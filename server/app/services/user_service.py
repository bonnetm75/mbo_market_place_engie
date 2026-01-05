"""
User service for fetching current user info using Databricks SDK.

Uses User Authorization (on-behalf-of) to get user identity.
All other API calls use App Authorization (service principal).

Docs: https://docs.databricks.com/aws/en/dev-tools/databricks-apps/auth
SDK: https://databricks-sdk-py.readthedocs.io/en/latest/workspace/iam/current_user.html
"""

import logging
from typing import Dict, Any, Optional

from .databricks_client import get_databricks_client, SDK_AVAILABLE

logger = logging.getLogger(__name__)

# Import SDK conditionally
if SDK_AVAILABLE:
    from databricks.sdk import WorkspaceClient
    from databricks.sdk.core import Config


class UserInfo:
    """User information from Databricks SDK"""
    
    def __init__(self, user_obj: Any):
        """
        Initialize from Databricks SDK User object.
        The User object has attributes like: id, user_name, display_name, emails, groups, etc.
        """
        self.id = str(getattr(user_obj, 'id', '') or '')
        self.user_name = getattr(user_obj, 'user_name', '') or ''
        self.display_name = getattr(user_obj, 'display_name', '') or ''
        self.active = getattr(user_obj, 'active', True)
        
        # Extract name parts
        name = getattr(user_obj, 'name', None)
        if name:
            self.given_name = getattr(name, 'given_name', '') or ''
            self.family_name = getattr(name, 'family_name', '') or ''
        else:
            self.given_name = ''
            self.family_name = ''
        
        # Extract primary email
        emails = getattr(user_obj, 'emails', []) or []
        self.email = ''
        for email in emails:
            if getattr(email, 'primary', False):
                self.email = getattr(email, 'value', '') or ''
                break
        if not self.email and emails:
            self.email = getattr(emails[0], 'value', '') or ''
        
        # Fallback to userName if no email found
        if not self.email:
            self.email = self.user_name
        
        # Extract groups
        groups = getattr(user_obj, 'groups', []) or []
        self.groups = [getattr(g, 'display', '') for g in groups if getattr(g, 'display', None)]
        
        # Extract roles
        roles = getattr(user_obj, 'roles', []) or []
        self.roles = [getattr(r, 'value', '') for r in roles if getattr(r, 'value', None)]
    
    def to_dict(self) -> Dict[str, Any]:
        """Convert to dictionary for API response"""
        return {
            "id": self.id,
            "userName": self.user_name,
            "displayName": self.display_name,
            "givenName": self.given_name,
            "familyName": self.family_name,
            "email": self.email,
            "active": self.active,
            "groups": self.groups,
            "roles": self.roles
        }


class UserService:
    """
    Service for fetching user information using Databricks SDK.
    
    Uses User Authorization (on-behalf-of) for getting user identity.
    The user's access token comes from X-Forwarded-Access-Token header
    in Databricks Apps production environment.
    """
    
    def __init__(self):
        self._client_manager = get_databricks_client()
    
    @property
    def is_available(self) -> bool:
        """Check if service is available"""
        return SDK_AVAILABLE and self._client_manager.is_available
    
    def get_current_user(self, user_access_token: Optional[str] = None) -> Optional[UserInfo]:
        """
        Fetch current user info using Databricks SDK.
        
        In production (Databricks Apps), uses user's access token for on-behalf-of auth.
        In development, falls back to the service principal's identity.
        
        Args:
            user_access_token: The user's access token from X-Forwarded-Access-Token header.
                              If provided, creates a separate client for user identity.
        
        Returns:
            UserInfo object or None if failed
        """
        if not self.is_available:
            logger.warning("User service not available - Databricks client not initialized")
            return None
        
        try:
            if user_access_token:
                # Production: Use user's token to get their identity (on-behalf-of)
                # Create a Config that ONLY uses the token, ignoring OAuth env vars
                host = self._client_manager.host
                if not host:
                    logger.error("Databricks host not configured")
                    return None
                
                # Create a Config with explicit PAT (token) auth
                # Use auth_type="pat" to force token-based auth and prevent OAuth conflict
                # Setting credentials_provider=None prevents SDK from looking at env vars
                user_config = Config(
                    host=host,
                    token=user_access_token,
                    auth_type="pat",  # Force PAT auth, ignore OAuth credentials
                )
                
                user_client = WorkspaceClient(config=user_config)
                user = user_client.current_user.me()
                logger.info(f"Fetched user info via on-behalf-of: {getattr(user, 'display_name', 'unknown')}")
            else:
                # Development: Use service principal's identity (fallback)
                client = self._client_manager.client
                if not client:
                    logger.error("Databricks client is None")
                    return None
                
                user = client.current_user.me()
                logger.info(f"Fetched user info via service principal: {getattr(user, 'display_name', 'unknown')}")
            
            return UserInfo(user)
                
        except Exception as e:
            logger.error(f"Failed to fetch user info: {e}")
            return None


# Module-level singleton
_user_service: Optional[UserService] = None


def get_user_service() -> UserService:
    """Get the singleton user service instance"""
    global _user_service
    if _user_service is None:
        _user_service = UserService()
    return _user_service
