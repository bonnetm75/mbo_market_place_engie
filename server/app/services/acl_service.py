"""
Access Control List (ACL) Service for Data Products permissions.

Manages user access to data products based on email-based permissions.
Table schema: user_email (STRING), dp_identifier_access (STRING), id (STRING)

Uses the application's service principal for database access (not user identity).
"""

import logging
import time
import asyncio
from typing import Dict, Any, List, Optional, Set

from ..core.config import settings
from .databricks_client import get_databricks_client, SDK_AVAILABLE

logger = logging.getLogger(__name__)

# Import SQLAlchemy with graceful fallback
try:
    from sqlalchemy import text
    from sqlalchemy.ext.asyncio import create_async_engine, AsyncEngine
    SQLALCHEMY_AVAILABLE = True
except ImportError:
    SQLALCHEMY_AVAILABLE = False
    logger.warning("SQLAlchemy not available - ACL operations disabled")

# Token TTL in seconds (refresh before expiry, Databricks tokens typically last 1 hour)
TOKEN_REFRESH_INTERVAL = 45 * 60  # Refresh every 45 minutes


class ACLService:
    """
    Service for managing data product access control.
    
    Uses the ACL table to determine user permissions and handle subscriptions.
    IMPORTANT: Always uses the application's service principal for database access,
    not the user's identity.
    """
    
    def __init__(self):
        self._client_manager = get_databricks_client()
        self._engine: Optional[AsyncEngine] = None
        self._engine_created_at: float = 0
        self._cache: Dict[str, Set[str]] = {}  # user_email -> set of dp_identifiers
        
        if SDK_AVAILABLE and SQLALCHEMY_AVAILABLE:
            self._initialize()
    
    @property
    def is_available(self) -> bool:
        """Check if ACL service is available"""
        return self._engine is not None
    
    @property
    def acl_table(self) -> str:
        """Get the ACL table name from settings"""
        return settings.acl_table
    
    def _initialize(self) -> None:
        """Initialize database connection"""
        try:
            if not self._client_manager.is_available or not settings.database.is_configured:
                logger.warning("Database not configured for ACL service")
                return
            
            self._create_engine()
            
        except Exception as e:
            logger.error(f"Failed to initialize ACL service: {e}")
    
    def _create_engine(self) -> bool:
        """
        Create a new SQLAlchemy engine with fresh OAuth credentials.
        Uses the application's service principal credentials.
        Returns True if successful, False otherwise.
        """
        try:
            # Dispose old engine if exists
            if self._engine:
                try:
                    loop = asyncio.get_event_loop()
                    if loop.is_running():
                        asyncio.create_task(self._dispose_old_engine(self._engine))
                    else:
                        loop.run_until_complete(self._engine.dispose())
                except RuntimeError:
                    pass
                self._engine = None
            
            # Generate fresh OAuth password using application's service principal
            password = self._client_manager.generate_database_password(
                settings.database.instance_name
            )
            
            if not password:
                logger.warning("Failed to generate database password for ACL")
                return False
            
            from urllib.parse import quote_plus
            db = settings.database
            encoded_password = quote_plus(password)
            url = f"postgresql+asyncpg://{db.user}:{encoded_password}@{db.host}:{db.port}/{db.database}"
            
            self._engine = create_async_engine(
                url,
                pool_size=3,
                max_overflow=5,
                pool_pre_ping=True,
                pool_recycle=1800
            )
            self._engine_created_at = time.time()
            logger.info(f"ACL service engine created with table: {self.acl_table}")
            return True
            
        except Exception as e:
            logger.error(f"Failed to create ACL engine: {e}")
            return False
    
    async def _dispose_old_engine(self, engine: AsyncEngine) -> None:
        """Dispose of an old engine asynchronously"""
        try:
            await engine.dispose()
        except Exception as e:
            logger.warning(f"Error disposing old ACL engine: {e}")
    
    async def _ensure_fresh_engine(self) -> bool:
        """
        Ensure the database engine has a valid token.
        Refreshes if token is about to expire.
        Returns True if engine is available, False otherwise.
        """
        if not self._engine:
            return self._create_engine()
        
        # Check if token needs refresh
        elapsed = time.time() - self._engine_created_at
        if elapsed > TOKEN_REFRESH_INTERVAL:
            logger.info(f"ACL engine token expired ({elapsed:.0f}s old), refreshing...")
            return self._create_engine()
        
        return True
    
    async def get_user_permissions(self, user_email: str) -> Set[str]:
        """
        Get all data product identifiers the user has access to.
        
        Args:
            user_email: User's email address
            
        Returns:
            Set of dp_identifier values the user can access
        """
        # Check cache first
        cache_key = user_email.lower().strip()
        if cache_key in self._cache:
            return self._cache[cache_key]
        
        # Ensure we have a valid engine with fresh token
        if not await self._ensure_fresh_engine():
            logger.warning("ACL service not available, returning empty permissions")
            return set()
        
        # Try query with retry on auth failure
        for attempt in range(2):
            try:
                query = f"""
                    SELECT dp_identifier_access 
                    FROM {self.acl_table} 
                    WHERE LOWER(user_email) = :email
                """
                
                async with self._engine.begin() as conn:
                    result = await conn.execute(
                        text(query),
                        {"email": cache_key}
                    )
                    rows = result.fetchall()
                    permissions = {row[0] for row in rows if row[0]}
                
                # Cache the result
                self._cache[cache_key] = permissions
                logger.info(f"Loaded {len(permissions)} permissions for {user_email}")
                return permissions
                
            except Exception as e:
                error_str = str(e).lower()
                if attempt == 0 and ("authorization" in error_str or "token" in error_str or "login" in error_str):
                    logger.warning(f"Auth error on get_user_permissions, refreshing token: {e}")
                    self._create_engine()
                    continue
                logger.error(f"Failed to get user permissions: {e}")
                return set()
        
        return set()
    
    async def check_access(self, user_email: str, dp_identifier: str) -> bool:
        """
        Check if a user has access to a specific data product.
        
        Args:
            user_email: User's email address
            dp_identifier: Data product identifier
            
        Returns:
            True if user has access, False otherwise
        """
        permissions = await self.get_user_permissions(user_email)
        return dp_identifier in permissions
    
    async def subscribe(self, user_email: str, dp_identifier: str, dp_id: str) -> Dict[str, Any]:
        """
        Subscribe a user to a data product (grant access).
        
        Adds a new row to the ACL table.
        
        Args:
            user_email: User's email address
            dp_identifier: Data product identifier (e.g., "DP-RNF-BESS-VERA")
            dp_id: Data product ID (e.g., "1", "2")
            
        Returns:
            Result dict with success status and message
        """
        # Ensure we have a valid engine with fresh token
        if not await self._ensure_fresh_engine():
            return {"success": False, "error": "ACL service not available"}
        
        # Check if already subscribed
        if await self.check_access(user_email, dp_identifier):
            return {"success": True, "message": "Already subscribed", "already_subscribed": True}
        
        # Try insert with retry on auth failure
        for attempt in range(2):
            try:
                query = f"""
                    INSERT INTO {self.acl_table} (user_email, dp_identifier_access, id)
                    VALUES (:email, :dp_identifier, :dp_id)
                """
                
                async with self._engine.begin() as conn:
                    await conn.execute(
                        text(query),
                        {
                            "email": user_email.lower().strip(),
                            "dp_identifier": dp_identifier,
                            "dp_id": dp_id
                        }
                    )
                
                # Invalidate cache for this user
                cache_key = user_email.lower().strip()
                if cache_key in self._cache:
                    self._cache[cache_key].add(dp_identifier)
                
                logger.info(f"Granted access to {dp_identifier} for {user_email}")
                return {"success": True, "message": "Successfully subscribed"}
                
            except Exception as e:
                error_str = str(e).lower()
                if attempt == 0 and ("authorization" in error_str or "token" in error_str or "login" in error_str):
                    logger.warning(f"Auth error on subscribe, refreshing token: {e}")
                    self._create_engine()
                    continue
                logger.error(f"Failed to subscribe user: {e}")
                return {"success": False, "error": str(e)}
        
        return {"success": False, "error": "Failed after retry"}
    
    async def unsubscribe(self, user_email: str, dp_identifier: str) -> Dict[str, Any]:
        """
        Unsubscribe a user from a data product (revoke access).
        
        Args:
            user_email: User's email address
            dp_identifier: Data product identifier
            
        Returns:
            Result dict with success status
        """
        # Ensure we have a valid engine with fresh token
        if not await self._ensure_fresh_engine():
            return {"success": False, "error": "ACL service not available"}
        
        # Try delete with retry on auth failure
        for attempt in range(2):
            try:
                query = f"""
                    DELETE FROM {self.acl_table} 
                    WHERE LOWER(user_email) = :email 
                    AND dp_identifier_access = :dp_identifier
                """
                
                async with self._engine.begin() as conn:
                    await conn.execute(
                        text(query),
                        {
                            "email": user_email.lower().strip(),
                            "dp_identifier": dp_identifier
                        }
                    )
                
                # Invalidate cache
                cache_key = user_email.lower().strip()
                if cache_key in self._cache:
                    self._cache[cache_key].discard(dp_identifier)
                
                logger.info(f"Revoked access to {dp_identifier} for {user_email}")
                return {"success": True, "message": "Successfully unsubscribed"}
                
            except Exception as e:
                error_str = str(e).lower()
                if attempt == 0 and ("authorization" in error_str or "token" in error_str or "login" in error_str):
                    logger.warning(f"Auth error on unsubscribe, refreshing token: {e}")
                    self._create_engine()
                    continue
                logger.error(f"Failed to unsubscribe user: {e}")
                return {"success": False, "error": str(e)}
        
        return {"success": False, "error": "Failed after retry"}
    
    def clear_cache(self, user_email: Optional[str] = None) -> None:
        """Clear permissions cache"""
        if user_email:
            cache_key = user_email.lower().strip()
            self._cache.pop(cache_key, None)
        else:
            self._cache.clear()


# Module-level singleton
_acl_service: Optional[ACLService] = None


def get_acl_service() -> ACLService:
    """Get the singleton ACL service instance"""
    global _acl_service
    if _acl_service is None:
        _acl_service = ACLService()
    return _acl_service

