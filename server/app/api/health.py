"""
Health check endpoints for monitoring system status
ENGIE Data Intelligence Marketplace
"""

import os
import time
from datetime import datetime
from typing import Dict, Any

from fastapi import APIRouter, Request
from pydantic import BaseModel

from ..services.database_service import DatabaseService

router = APIRouter()

class HealthResponse(BaseModel):
    """Health check response model"""
    status: str
    timestamp: str
    version: str
    environment: str
    uptime_seconds: float
    database: Dict[str, Any]
    system: Dict[str, Any]

# Track startup time for uptime calculation
startup_time = time.time()

@router.get("/health", response_model=HealthResponse)
async def health_check(request: Request) -> HealthResponse:
    """
    Comprehensive health check endpoint
    
    Returns:
        Health status including system, database, and application metrics
    """
    current_time = time.time()
    uptime = current_time - startup_time
    
    # Check database health
    db_service = request.app.state.db_service if hasattr(request.app.state, 'db_service') else DatabaseService()
    
    try:
        db_status = await db_service.get_health_status()
        database_healthy = db_status["connected"]
    except Exception as e:
        db_status = {
            "connected": False,
            "error": str(e),
            "connection_pool": "unavailable",
            "last_check": datetime.utcnow().isoformat()
        }
        database_healthy = False
    
    # Determine overall status
    overall_status = "healthy" if database_healthy else "degraded"
    
    return HealthResponse(
        status=overall_status,
        timestamp=datetime.utcnow().isoformat(),
        version="1.0.0",
        environment=os.getenv("FASTAPI_ENV", "development"),
        uptime_seconds=uptime,
        database=db_status,
        system={
            "python_version": f"{os.sys.version_info.major}.{os.sys.version_info.minor}.{os.sys.version_info.micro}",
            "platform": os.name,
            "memory_usage": "n/a",
            "cpu_usage": "n/a"
        }
    )

@router.get("/health/simple")
async def simple_health_check():
    """
    Simple health check endpoint for load balancers
    
    Returns:
        Basic OK status
    """
    return {"status": "ok", "timestamp": datetime.utcnow().isoformat()}

@router.get("/health/config")
async def config_check():
    """
    Check which environment variables are configured (values hidden for security)
    
    Returns:
        Configuration status showing which env vars are set
    """
    # List of environment variables to check (without revealing values)
    env_vars = [
        "FASTAPI_ENV",
        "DATABRICKS_HOST",
        "DATABRICKS_WAREHOUSE_ID",
        "DATABRICKS_CLIENT_ID",
        "DATABRICKS_CLIENT_SECRET",
        "DATABRICKS_PROFILE",
        "PGHOST",
        "PGDATABASE",
        "PGINSTANCE_NAME",
        "PGPORT",
        "PGUSER",
        "DATASETS_TABLE",
        "ACL_TABLE",
        "COCKPIT_WORKSPACE_URL",
        "CORS_ORIGINS",
        "PORT",
        "HOST",
    ]
    
    config_status = {}
    for var in env_vars:
        value = os.getenv(var)
        if value:
            # Show first few chars for non-sensitive vars, just "set" for sensitive ones
            if var in ["DATABRICKS_CLIENT_SECRET", "PGPASSWORD"]:
                config_status[var] = "***SET***"
            elif var in ["DATABRICKS_HOST", "PGHOST", "COCKPIT_WORKSPACE_URL"]:
                config_status[var] = value[:30] + "..." if len(value) > 30 else value
            else:
                config_status[var] = value
        else:
            config_status[var] = None
    
    return {
        "timestamp": datetime.utcnow().isoformat(),
        "environment": os.getenv("FASTAPI_ENV", "development"),
        "config": config_status,
        "env_file_loaded": any(os.getenv(v) for v in env_vars)
    }

