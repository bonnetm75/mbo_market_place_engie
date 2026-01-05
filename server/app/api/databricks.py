"""
Databricks API endpoints for health checks and service status
ENGIE Data Intelligence Marketplace
"""

from typing import Dict, Any
from fastapi import APIRouter, Request, HTTPException, Depends

from ..services.databricks_service import DatabricksService

router = APIRouter()

def get_databricks_service() -> DatabricksService:
    """Dependency to get Databricks service"""
    return DatabricksService()

@router.get("/databricks/health")
async def get_databricks_health(
    databricks_service: DatabricksService = Depends(get_databricks_service)
) -> Dict[str, Any]:
    """
    Get Databricks service health status
    
    Returns:
        Health status information for Databricks service
    """
    try:
        health_status = databricks_service.get_health_status()
        return {
            "status": "healthy" if health_status["available"] else "unavailable",
            "details": health_status
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to get Databricks health: {str(e)}")

@router.post("/databricks/test-connection")
async def test_databricks_connection(
    databricks_service: DatabricksService = Depends(get_databricks_service)
) -> Dict[str, Any]:
    """
    Test Databricks SQL warehouse connection
    
    Returns:
        Connection test results
    """
    try:
        test_result = await databricks_service.test_connection()
        
        if test_result["success"]:
            return {
                "status": "success",
                "message": "Databricks connection successful",
                "details": test_result
            }
        else:
            return {
                "status": "failed",
                "message": "Databricks connection failed",
                "details": test_result
            }
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Connection test failed: {str(e)}")

@router.post("/databricks/refresh-connection")
async def refresh_databricks_connection(
    databricks_service: DatabricksService = Depends(get_databricks_service)
) -> Dict[str, Any]:
    """
    Manually refresh Databricks connection (useful for token refresh)
    
    Returns:
        Connection refresh results
    """
    try:
        success = await databricks_service._refresh_connection()
        
        if success:
            # Test the refreshed connection
            test_result = await databricks_service.test_connection()
            return {
                "status": "success",
                "message": "Databricks connection refreshed successfully",
                "connection_test": test_result,
                "health_status": databricks_service.get_health_status()
            }
        else:
            return {
                "status": "failed",
                "message": "Failed to refresh Databricks connection",
                "health_status": databricks_service.get_health_status()
            }
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Connection refresh failed: {str(e)}")

@router.post("/databricks/execute-query")
async def execute_databricks_query(
    request: Dict[str, Any],
    databricks_service: DatabricksService = Depends(get_databricks_service)
) -> Dict[str, Any]:
    """
    Execute a SQL query against Databricks SQL warehouse
    
    Args:
        request: Dictionary containing 'sql' query and optional 'limit'
        
    Returns:
        Query execution results
    """
    try:
        sql = request.get("sql")
        if not sql:
            raise HTTPException(status_code=400, detail="SQL query is required")
        
        limit = request.get("limit", 100)  # Default limit of 100 rows
        
        result = await databricks_service.execute_sql_query(sql, limit)
        
        if result["success"]:
            return {
                "status": "success",
                "data": result["data"],
                "columns": result["columns"],
                "row_count": result["row_count"],
                "metadata": {
                    "warehouse_id": result.get("warehouse_id"),
                    "execution_time_ms": result.get("execution_time_ms"),
                    "data_source": result.get("data_source")
                }
            }
        else:
            return {
                "status": "failed",
                "error": result["error"],
                "data": [],
                "columns": []
            }
            
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Query execution failed: {str(e)}")

@router.get("/databricks/connection-status")
async def get_databricks_connection_status(
    databricks_service: DatabricksService = Depends(get_databricks_service)
) -> Dict[str, Any]:
    """
    Get detailed Databricks connection status and health information
    
    Returns:
        Detailed connection status including age, health, and recommendations
    """
    try:
        health_status = databricks_service.get_health_status()
        
        # Determine if connection needs refresh
        needs_refresh = False
        refresh_reason = None
        
        if not health_status["available"]:
            needs_refresh = True
            refresh_reason = "Connection not available"
        elif health_status["connection_age_hours"] and health_status["connection_age_hours"] > 10:
            needs_refresh = True
            refresh_reason = f"Connection is {health_status['connection_age_hours']:.1f} hours old"
        
        return {
            "status": "healthy" if health_status["available"] else "unhealthy",
            "health_details": health_status,
            "needs_refresh": needs_refresh,
            "refresh_reason": refresh_reason,
            "recommendations": {
                "auto_refresh_enabled": True,
                "max_connection_age_hours": health_status["max_connection_age_hours"],
                "current_age_hours": health_status["connection_age_hours"]
            }
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to get connection status: {str(e)}")

