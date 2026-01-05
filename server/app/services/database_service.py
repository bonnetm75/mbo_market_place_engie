"""
Database service for PostgreSQL/Lakebase operations
Handles Databricks OAuth authentication with automatic token refresh
"""

import json
import logging
import time
from typing import Dict, Any, List, Optional
from datetime import datetime
from pathlib import Path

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
    logger.warning("SQLAlchemy not available - database operations disabled")

# Token TTL in seconds (refresh before expiry, Databricks tokens typically last 1 hour)
TOKEN_REFRESH_INTERVAL = 45 * 60  # Refresh every 45 minutes


class DatabaseService:
    """
    PostgreSQL database service with Databricks OAuth authentication.
    Automatically refreshes tokens and handles connection failures.
    Falls back to JSON data when database is unavailable.
    """
    
    def __init__(self):
        self._engine: Optional[AsyncEngine] = None
        self._engine_created_at: float = 0
        self._json_data: List[Dict] = []
        self.use_fallback = True
        
        # Use shared Databricks client
        self._client_manager = get_databricks_client()
        
        if SDK_AVAILABLE and SQLALCHEMY_AVAILABLE:
            self._initialize()
        else:
            logger.info("Database dependencies unavailable - using fallback mode")
            self._load_fallback_data()
    
    def _initialize(self) -> None:
        """Initialize database connection with Databricks OAuth"""
        try:
            if self._client_manager.is_available and settings.database.is_configured:
                self._create_engine()
                if self._engine:
                    return
            
            self._load_fallback_data()
        except Exception as e:
            logger.error(f"Database initialization failed: {e}")
            self._load_fallback_data()
    
    def _create_engine(self) -> bool:
        """
        Create a new SQLAlchemy engine with fresh OAuth credentials.
        Returns True if successful, False otherwise.
        """
        try:
            # Dispose old engine if exists
            if self._engine:
                import asyncio
                try:
                    loop = asyncio.get_event_loop()
                    if loop.is_running():
                        # Schedule disposal in background
                        asyncio.create_task(self._dispose_old_engine(self._engine))
                    else:
                        loop.run_until_complete(self._engine.dispose())
                except RuntimeError:
                    # No event loop, engine will be garbage collected
                    pass
                self._engine = None
            
            # Generate fresh OAuth password
            password = self._client_manager.generate_database_password(
                settings.database.instance_name
            )
            
            if not password:
                logger.warning("Failed to generate database password")
                return False
            
            url = self._build_connection_url(password)
            self._engine = create_async_engine(
                url,
                pool_size=5,
                max_overflow=10,
                pool_pre_ping=True,
                pool_recycle=1800,  # Recycle connections every 30 minutes
                echo=settings.is_development
            )
            self._engine_created_at = time.time()
            self.use_fallback = False
            logger.info("Database engine created with fresh OAuth credentials")
            return True
            
        except Exception as e:
            logger.error(f"Failed to create database engine: {e}")
            return False
    
    async def _dispose_old_engine(self, engine: AsyncEngine) -> None:
        """Dispose of an old engine in the background"""
        try:
            await engine.dispose()
        except Exception as e:
            logger.warning(f"Error disposing old engine: {e}")
    
    def _should_refresh_engine(self) -> bool:
        """Check if the engine should be refreshed due to token expiry"""
        if not self._engine or not self._engine_created_at:
            return True
        age = time.time() - self._engine_created_at
        return age >= TOKEN_REFRESH_INTERVAL
    
    async def _ensure_fresh_engine(self) -> bool:
        """
        Ensure we have a fresh engine with valid credentials.
        Refreshes if needed.
        """
        if self._should_refresh_engine():
            logger.info("Refreshing database engine due to token expiry")
            return self._create_engine()
        return True
    
    def _build_connection_url(self, password: str) -> str:
        """Build SQLAlchemy async connection URL"""
        db = settings.database
        # URL-encode the password to handle special characters
        from urllib.parse import quote_plus
        encoded_password = quote_plus(password)
        return f"postgresql+asyncpg://{db.user}:{encoded_password}@{db.host}:{db.port}/{db.database}"
    
    def _load_fallback_data(self) -> None:
        """Load JSON fallback data"""
        self.use_fallback = True
        json_path = Path(__file__).parent.parent.parent / "data" / "datasets.json"
        
        try:
            if json_path.exists():
                with open(json_path, 'r', encoding='utf-8') as f:
                    self._json_data = json.load(f)
                logger.info(f"Loaded {len(self._json_data)} data products from fallback")
            else:
                logger.warning(f"Fallback file not found: {json_path}")
                self._json_data = []
        except Exception as e:
            logger.error(f"Failed to load fallback data: {e}")
            self._json_data = []
    
    async def execute_query(self, sql: str, params: Optional[Dict] = None) -> Dict[str, Any]:
        """
        Execute SQL query against the database.
        Automatically handles token refresh and connection failures.
        """
        if self.use_fallback:
            return self._get_fallback_result()
        
        # Ensure we have a fresh engine
        await self._ensure_fresh_engine()
        
        if not self._engine:
            return self._get_fallback_result()
        
        logger.info(f"Executing: {sql[:80]}...")
        
        # Try query with retry on auth failure
        for attempt in range(2):
            try:
                async with self._engine.begin() as conn:
                    result = await conn.execute(text(sql), params or {})
                    
                    if result.returns_rows:
                        rows = result.fetchall()
                        columns = list(result.keys())
                        data = [dict(zip(columns, row)) for row in rows]
                        return {"success": True, "data": data, "columns": columns, "row_count": len(data)}
                    
                    return {"success": True, "data": [], "columns": [], "row_count": result.rowcount}
                    
            except Exception as e:
                error_msg = str(e).lower()
                
                # Check if this is an authentication error
                is_auth_error = any(keyword in error_msg for keyword in [
                    'authentication', 'password', 'credential', 'unauthorized',
                    'permission denied', 'access denied', 'login', 'auth'
                ])
                
                if is_auth_error and attempt == 0:
                    logger.warning(f"Auth error detected, refreshing credentials: {e}")
                    # Force engine refresh
                    self._engine_created_at = 0
                    if self._create_engine():
                        continue  # Retry with fresh credentials
                
                logger.error(f"Query failed (attempt {attempt + 1}): {e}")
        
        # All retries failed, use fallback
        return self._get_fallback_result()
    
    def _get_fallback_result(self) -> Dict[str, Any]:
        """Get result from JSON fallback data"""
        if not self._json_data:
            self._load_fallback_data()
        return {"success": True, "data": self._json_data, "columns": [], "row_count": len(self._json_data)}
    
    def get_fallback_data(self) -> List[Dict[str, Any]]:
        """Get raw fallback JSON data"""
        return self._json_data
    
    async def test_connection(self) -> Dict[str, Any]:
        """Test database connectivity"""
        if self.use_fallback:
            return {"success": False, "error": "Database not available", "fallback_mode": True}
        
        # Ensure fresh engine
        await self._ensure_fresh_engine()
        
        if not self._engine:
            return {"success": False, "error": "Database engine not available", "fallback_mode": True}
        
        try:
            start = datetime.utcnow()
            async with self._engine.begin() as conn:
                result = await conn.execute(text("SELECT 1"))
                result.scalar()
            elapsed = (datetime.utcnow() - start).total_seconds() * 1000
            
            engine_age = time.time() - self._engine_created_at
            return {
                "success": True,
                "connection_time_ms": elapsed,
                "engine_age_seconds": int(engine_age),
                "refresh_in_seconds": max(0, int(TOKEN_REFRESH_INTERVAL - engine_age))
            }
        except Exception as e:
            return {"success": False, "error": str(e), "fallback_mode": True}
    
    async def close(self) -> None:
        """Close database connections"""
        if self._engine:
            await self._engine.dispose()
            self._engine = None
            logger.info("Database connections closed")
