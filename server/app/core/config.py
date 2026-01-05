"""
Centralized configuration for ENGIE Data Intelligence Marketplace
All environment variables and settings in one place
"""

import os
from dataclasses import dataclass, field
from typing import Optional
from functools import lru_cache


@dataclass
class DatabricksConfig:
    """Databricks connection configuration"""
    host: Optional[str] = field(default_factory=lambda: os.getenv("DATABRICKS_HOST"))
    profile: Optional[str] = field(default_factory=lambda: os.getenv("DATABRICKS_PROFILE"))
    client_id: Optional[str] = field(default_factory=lambda: os.getenv("DATABRICKS_CLIENT_ID"))
    client_secret: Optional[str] = field(default_factory=lambda: os.getenv("DATABRICKS_CLIENT_SECRET"))
    warehouse_id: Optional[str] = field(default_factory=lambda: os.getenv("DATABRICKS_WAREHOUSE_ID"))
    genie_space_id: Optional[str] = field(default_factory=lambda: os.getenv("GENIE_SPACE_ID"))
    
    @property
    def has_oauth_credentials(self) -> bool:
        """Check if OAuth M2M credentials are available"""
        return all([self.client_id, self.client_secret, self.host])
    
    @property
    def has_profile(self) -> bool:
        """Check if profile-based auth is available"""
        return bool(self.profile)
    
    @property
    def has_genie(self) -> bool:
        """Check if Genie space is configured"""
        return bool(self.genie_space_id)


@dataclass
class DatabaseConfig:
    """PostgreSQL/Lakebase connection configuration"""
    host: Optional[str] = field(default_factory=lambda: os.getenv("PGHOST"))
    port: int = field(default_factory=lambda: int(os.getenv("PGPORT", "5432")))
    database: str = field(default_factory=lambda: os.getenv("PGDATABASE", "marketplace"))
    user: str = field(default_factory=lambda: os.getenv("PGUSER", "marketplace_user"))
    password: Optional[str] = field(default_factory=lambda: os.getenv("PGPASSWORD"))
    instance_name: Optional[str] = field(default_factory=lambda: os.getenv("PGINSTANCE_NAME"))
    
    @property
    def is_configured(self) -> bool:
        """Check if database is properly configured"""
        return bool(self.host and self.instance_name)


@dataclass
class Settings:
    """Application settings - singleton pattern"""
    environment: str = field(default_factory=lambda: os.getenv("FASTAPI_ENV", "development"))
    datasets_table: str = field(default_factory=lambda: os.getenv("DATASETS_TABLE", "engie_marketplace.datasets"))
    acl_table: str = field(default_factory=lambda: os.getenv("ACL_TABLE", "engie_marketplace.dataproduct_permissions"))
    workspace_url: Optional[str] = field(default_factory=lambda: os.getenv("COCKPIT_WORKSPACE_URL"))
    cors_origins: str = field(default_factory=lambda: os.getenv("CORS_ORIGINS", "*"))
    
    # Sub-configurations
    databricks: DatabricksConfig = field(default_factory=DatabricksConfig)
    database: DatabaseConfig = field(default_factory=DatabaseConfig)
    
    # Connection timeouts (in hours)
    max_connection_age_hours: int = 6
    max_credential_age_hours: int = 1
    
    @property
    def is_development(self) -> bool:
        return self.environment == "development"
    
    @property
    def is_production(self) -> bool:
        return self.environment == "production"


@lru_cache()
def get_settings() -> Settings:
    """Get cached settings instance"""
    return Settings()


# Global settings instance
settings = get_settings()

