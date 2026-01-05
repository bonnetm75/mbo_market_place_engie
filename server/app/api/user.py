"""
User API endpoints

Uses User Authorization (on-behalf-of) for identity.
The user's access token comes from X-Forwarded-Access-Token header
in Databricks Apps production environment.

Docs: https://docs.databricks.com/aws/en/dev-tools/databricks-apps/auth
"""

from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel
from typing import List, Optional

from ..services.user_service import get_user_service

router = APIRouter(tags=["user"])


class UserResponse(BaseModel):
    """Response model for current user"""
    id: str
    userName: str
    displayName: str
    givenName: str
    familyName: str
    email: str
    active: bool
    groups: List[str] = []
    roles: List[str] = []


@router.get("/user/me", response_model=UserResponse)
def get_current_user(request: Request) -> UserResponse:
    """
    Get current authenticated user information from Databricks.
    
    In production (Databricks Apps):
    - Uses X-Forwarded-Access-Token header for on-behalf-of user authorization
    - This ensures the user's identity is retrieved, not the service principal's
    
    In development:
    - Falls back to service principal identity if no user token is available
    """
    service = get_user_service()
    
    if not service.is_available:
        raise HTTPException(
            status_code=503,
            detail="User service not available - Databricks not configured"
        )
    
    # Extract user's access token from request headers (set by Databricks Apps)
    # Headers are case-insensitive in HTTP, FastAPI normalizes them
    user_access_token: Optional[str] = request.headers.get("x-forwarded-access-token")
    
    # Also try to get email from header (useful for logging/debugging)
    user_email_header: Optional[str] = request.headers.get("x-forwarded-email")
    if user_email_header:
        # Log that we're in production mode with user context
        import logging
        logging.getLogger(__name__).info(f"User request from: {user_email_header}")
    
    # Get user info using on-behalf-of authorization (if token available)
    user_info = service.get_current_user(user_access_token=user_access_token)
    
    if not user_info:
        raise HTTPException(
            status_code=401,
            detail="Unable to fetch user information"
        )
    
    return UserResponse(**user_info.to_dict())
