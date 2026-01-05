"""
Access Control List (ACL) API endpoints for data product permissions.

Handles checking user access and subscribing/unsubscribing to data products.
Uses X-Forwarded-Email header or User Service for user identity.
"""

import logging
from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel
from typing import List, Optional

from ..services.acl_service import get_acl_service
from ..services.user_service import UserService
from ..core.config import settings

logger = logging.getLogger(__name__)
router = APIRouter(tags=["acl"])


class SubscriptionRequest(BaseModel):
    """Request model for subscribing to a data product"""
    dpIdentifier: str
    dpId: str


class SubscriptionResponse(BaseModel):
    """Response model for subscription operations"""
    success: bool
    message: str
    alreadySubscribed: bool = False


class AccessCheckResponse(BaseModel):
    """Response model for access check"""
    hasAccess: bool
    dpIdentifier: str


class BulkAccessCheckResponse(BaseModel):
    """Response model for bulk access check"""
    permissions: dict  # dpIdentifier -> hasAccess


def _get_user_email(request: Request) -> str:
    """
    Extract user email from request.
    
    Priority:
    1. X-Forwarded-Email header (set by Databricks Apps proxy)
    2. Use UserService to get email from SCIM API (works in both dev and prod)
    3. Development fallback
    """
    # Try X-Forwarded-Email (set by Databricks Apps)
    email = request.headers.get("x-forwarded-email")
    if email:
        logger.debug(f"Using X-Forwarded-Email: {email}")
        return email.lower().strip()
    
    # Try to get user from UserService
    # In development, this uses the service principal identity
    # In production with X-Forwarded-Access-Token, it uses user's identity
    try:
        user_token = request.headers.get("x-forwarded-access-token")
        user_service = UserService()
        user_info = user_service.get_current_user(user_access_token=user_token)
        if user_info and user_info.email:
            logger.info(f"Using email from UserService: {user_info.email}")
            return user_info.email.lower().strip()
    except Exception as e:
        logger.warning(f"Failed to get user email from UserService: {e}")
    
    # Fallback for development
    logger.warning("No user email found, using development fallback: demo@engie.com")
    return "demo@engie.com"


@router.get("/acl/check/{dp_identifier}", response_model=AccessCheckResponse)
async def check_access(dp_identifier: str, request: Request) -> AccessCheckResponse:
    """
    Check if the current user has access to a specific data product.
    """
    acl = get_acl_service()
    
    if not acl.is_available:
        # If ACL service is not available, grant access by default
        logger.warning("ACL service not available, granting access by default")
        return AccessCheckResponse(hasAccess=True, dpIdentifier=dp_identifier)
    
    user_email = _get_user_email(request)
    logger.info(f"Checking access for user '{user_email}' to data product '{dp_identifier}'")
    
    has_access = await acl.check_access(user_email, dp_identifier)
    logger.info(f"Access result for user '{user_email}' to '{dp_identifier}': {has_access}")
    
    return AccessCheckResponse(hasAccess=has_access, dpIdentifier=dp_identifier)


@router.post("/acl/check/bulk", response_model=BulkAccessCheckResponse)
async def check_access_bulk(dp_identifiers: List[str], request: Request) -> BulkAccessCheckResponse:
    """
    Check access for multiple data products at once.
    
    More efficient than calling check_access for each product individually.
    """
    acl = get_acl_service()
    
    if not acl.is_available:
        # If ACL service is not available, grant access by default
        return BulkAccessCheckResponse(
            permissions={dp_id: True for dp_id in dp_identifiers}
        )
    
    user_email = _get_user_email(request)
    user_permissions = await acl.get_user_permissions(user_email)
    
    permissions = {
        dp_id: dp_id in user_permissions 
        for dp_id in dp_identifiers
    }
    
    return BulkAccessCheckResponse(permissions=permissions)


@router.post("/acl/subscribe", response_model=SubscriptionResponse)
async def subscribe_to_dataproduct(
    subscription: SubscriptionRequest,
    request: Request
) -> SubscriptionResponse:
    """
    Subscribe the current user to a data product.
    
    This grants access by adding a row to the ACL table.
    In a production system, this would typically require admin approval.
    For now, access is granted immediately.
    """
    acl = get_acl_service()
    
    if not acl.is_available:
        raise HTTPException(
            status_code=503,
            detail="ACL service not available"
        )
    
    user_email = _get_user_email(request)
    
    result = await acl.subscribe(
        user_email=user_email,
        dp_identifier=subscription.dpIdentifier,
        dp_id=subscription.dpId
    )
    
    if not result.get("success"):
        raise HTTPException(
            status_code=500,
            detail=result.get("error", "Failed to subscribe")
        )
    
    return SubscriptionResponse(
        success=True,
        message=result.get("message", "Successfully subscribed"),
        alreadySubscribed=result.get("already_subscribed", False)
    )


@router.post("/acl/unsubscribe", response_model=SubscriptionResponse)
async def unsubscribe_from_dataproduct(
    subscription: SubscriptionRequest,
    request: Request
) -> SubscriptionResponse:
    """
    Unsubscribe the current user from a data product.
    
    This revokes access by removing the row from the ACL table.
    """
    acl = get_acl_service()
    
    if not acl.is_available:
        raise HTTPException(
            status_code=503,
            detail="ACL service not available"
        )
    
    user_email = _get_user_email(request)
    
    result = await acl.unsubscribe(
        user_email=user_email,
        dp_identifier=subscription.dpIdentifier
    )
    
    if not result.get("success"):
        raise HTTPException(
            status_code=500,
            detail=result.get("error", "Failed to unsubscribe")
        )
    
    return SubscriptionResponse(
        success=True,
        message=result.get("message", "Successfully unsubscribed"),
        alreadySubscribed=False
    )


@router.get("/acl/my-subscriptions")
async def get_my_subscriptions(request: Request) -> dict:
    """
    Get all data products the current user has access to.
    """
    acl = get_acl_service()
    
    if not acl.is_available:
        logger.warning("ACL service not available, returning empty subscriptions")
        return {"subscriptions": [], "count": 0}
    
    user_email = _get_user_email(request)
    logger.info(f"Fetching subscriptions for user: {user_email}")
    
    permissions = await acl.get_user_permissions(user_email)
    logger.info(f"User '{user_email}' has {len(permissions)} subscriptions: {list(permissions)}")
    
    return {
        "subscriptions": list(permissions),
        "count": len(permissions),
        "userEmail": user_email
    }

