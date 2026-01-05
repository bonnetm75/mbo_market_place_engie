"""
Configuration endpoints for providing environment-specific settings to the frontend
ENGIE Data Intelligence Marketplace
"""

import os
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional

router = APIRouter()

class WorkspaceConfigResponse(BaseModel):
    """Workspace configuration response model"""
    workspace_url: Optional[str]
    environment: str
    available: bool

@router.get("/config/workspace", response_model=WorkspaceConfigResponse)
async def get_workspace_config() -> WorkspaceConfigResponse:
    """
    Get Databricks workspace configuration
    
    Returns:
        Workspace URL and configuration details for frontend integration
    """
    workspace_url = os.getenv("COCKPIT_WORKSPACE_URL")
    environment = os.getenv("FASTAPI_ENV", "development")
    
    return WorkspaceConfigResponse(
        workspace_url=workspace_url,
        environment=environment,
        available=workspace_url is not None
    )

@router.get("/config/workspace/url")
async def get_workspace_url() -> dict:
    """
    Simple endpoint to get just the workspace URL
    
    Returns:
        Just the workspace URL for frontend use
    """
    workspace_url = os.getenv("COCKPIT_WORKSPACE_URL")
    
    if not workspace_url:
        raise HTTPException(
            status_code=404, 
            detail="COCKPIT_WORKSPACE_URL environment variable is not configured"
        )
    
    return {"workspace_url": workspace_url}

