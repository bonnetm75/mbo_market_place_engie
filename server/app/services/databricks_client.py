"""
Shared Databricks WorkspaceClient for all services
Provides singleton access to WorkspaceClient and authentication
"""

import logging
import uuid
from typing import Dict, Optional

from ..core.config import settings

logger = logging.getLogger(__name__)

# Import Databricks SDK with graceful fallback
try:
    from databricks.sdk import WorkspaceClient
    from databricks.sdk.core import Config
    SDK_AVAILABLE = True
except ImportError:
    SDK_AVAILABLE = False
    logger.warning("Databricks SDK not available")


class DatabricksClientManager:
    """
    Singleton manager for Databricks WorkspaceClient.
    Ensures all services share the same client and authentication.
    """
    
    _instance: Optional['DatabricksClientManager'] = None
    
    def __new__(cls) -> 'DatabricksClientManager':
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance._initialized = False
        return cls._instance
    
    def __init__(self):
        if self._initialized:
            return
        
        self._client: Optional[WorkspaceClient] = None
        self._host: Optional[str] = None
        self._warehouse_id: Optional[str] = None
        self._genie_space_id: Optional[str] = None
        self.is_available = False
        
        if SDK_AVAILABLE:
            self._initialize()
        
        self._initialized = True
    
    def _normalize_host(self, host: Optional[str]) -> Optional[str]:
        """Ensure host URL has https:// protocol prefix"""
        if not host:
            return None
        host = host.strip()
        if not host.startswith("http://") and not host.startswith("https://"):
            host = f"https://{host}"
        # Remove trailing slash
        return host.rstrip("/")
    
    def _initialize(self) -> None:
        """Initialize WorkspaceClient with configured authentication"""
        try:
            config = settings.databricks
            
            # Initialize client based on environment and available credentials
            if settings.is_development and config.has_profile:
                sdk_config = Config(profile=config.profile)
                self._client = WorkspaceClient(config=sdk_config)
                self._host = self._normalize_host(sdk_config.host)
                logger.info(f"Databricks client initialized with profile: {config.profile}")
            elif config.has_oauth_credentials:
                normalized_host = self._normalize_host(config.host)
                self._client = WorkspaceClient(
                    host=normalized_host,
                    client_id=config.client_id,
                    client_secret=config.client_secret
                )
                self._host = normalized_host
                logger.info("Databricks client initialized with OAuth credentials")
            else:
                # Try default authentication (environment variables, etc.)
                self._client = WorkspaceClient()
                self._host = self._normalize_host(self._client.config.host)
                logger.info("Databricks client initialized with default auth")
            
            # Store configuration
            self._warehouse_id = config.warehouse_id
            self._genie_space_id = config.genie_space_id
            
            if self._client:
                self.is_available = True
                logger.info(f"Databricks client ready (host: {self._host})")
            
        except Exception as e:
            logger.error(f"Failed to initialize Databricks client: {e}")
            self.is_available = False
    
    @property
    def client(self) -> Optional[WorkspaceClient]:
        """Get the shared WorkspaceClient instance"""
        return self._client
    
    @property
    def host(self) -> Optional[str]:
        """Get the Databricks workspace host URL"""
        return self._host
    
    @property
    def warehouse_id(self) -> Optional[str]:
        """Get the SQL warehouse ID"""
        return self._warehouse_id
    
    @property
    def genie_space_id(self) -> Optional[str]:
        """Get the Genie space ID"""
        return self._genie_space_id
    
    @property
    def has_warehouse(self) -> bool:
        """Check if SQL warehouse is configured"""
        return bool(self._warehouse_id)
    
    @property
    def has_genie(self) -> bool:
        """Check if Genie space is configured"""
        return bool(self._genie_space_id)
    
    def get_auth_headers(self) -> Dict[str, str]:
        """
        Get authentication headers for HTTP requests.
        Uses the same token/auth as the WorkspaceClient.
        """
        if not self._client:
            return {}
        
        try:
            # Try to get OAuth token directly
            token = self._client.config.token
            if token:
                return {"Authorization": f"Bearer {token}"}
            
            # Fallback: use authenticate() method which returns headers
            headers = dict(self._client.config.authenticate())
            return headers
            
        except Exception as e:
            logger.warning(f"Could not get auth headers: {e}")
            return {}
    
    def generate_database_password(self, instance_name: str) -> Optional[str]:
        """
        Generate OAuth password for Lakebase/PostgreSQL database connection.
        
        Args:
            instance_name: The database instance name
            
        Returns:
            OAuth password string or None if generation fails
        """
        if not self._client or not instance_name:
            logger.warning("Cannot generate database password: client or instance_name missing")
            return None
        
        try:
            credentials = self._client.database.generate_database_credential(
                instance_names=[instance_name],
                request_id=str(uuid.uuid4())
            )
            
            # Try different attribute names for the credential
            for field in ('credential', 'password', 'token', 'access_token'):
                if hasattr(credentials, field) and getattr(credentials, field):
                    logger.debug("Generated database OAuth password successfully")
                    return getattr(credentials, field)
            
            logger.warning("No valid credential field found in response")
            return None
            
        except Exception as e:
            logger.error(f"OAuth password generation failed: {e}")
            return None


# Module-level singleton accessor
_client_manager: Optional[DatabricksClientManager] = None


def get_databricks_client() -> DatabricksClientManager:
    """Get the shared DatabricksClientManager singleton"""
    global _client_manager
    if _client_manager is None:
        _client_manager = DatabricksClientManager()
    return _client_manager

