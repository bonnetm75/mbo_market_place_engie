"""
Databricks SQL Warehouse service
Handles query execution against Databricks SQL warehouses
"""

import logging
from typing import Dict, Any, Optional

from .databricks_client import get_databricks_client

logger = logging.getLogger(__name__)

# Import Databricks SDK with graceful fallback
try:
    from databricks.sdk.service.sql import StatementState
    SDK_AVAILABLE = True
except ImportError:
    SDK_AVAILABLE = False
    logger.warning("Databricks SDK not available - SQL operations disabled")


class DatabricksService:
    """Databricks SQL Warehouse service for query execution."""
    
    def __init__(self):
        self._client_manager = get_databricks_client()
    
    @property
    def is_available(self) -> bool:
        """Check if service is available (client initialized and warehouse configured)"""
        return (
            SDK_AVAILABLE and 
            self._client_manager.is_available and 
            self._client_manager.has_warehouse
        )
    
    @property
    def _client(self):
        """Get the shared WorkspaceClient"""
        return self._client_manager.client
    
    @property
    def _warehouse_id(self) -> Optional[str]:
        """Get the SQL warehouse ID"""
        return self._client_manager.warehouse_id
    
    async def execute_query(self, sql: str, limit: Optional[int] = None) -> Dict[str, Any]:
        """Execute SQL query against Databricks SQL warehouse"""
        if not SDK_AVAILABLE:
            return {"success": False, "error": "Databricks SDK not available", "data": [], "columns": []}
        
        if not self.is_available or not self._client or not self._warehouse_id:
            return {"success": False, "error": "Databricks service not configured", "data": [], "columns": []}
        
        # Apply limit if needed
        if limit and "LIMIT" not in sql.upper():
            sql = f"{sql.rstrip(';')} LIMIT {limit}"
        
        logger.info(f"Executing query: {sql[:80]}...")
        
        try:
            result = self._client.statement_execution.execute_statement(
                warehouse_id=self._warehouse_id,
                statement=sql,
                wait_timeout="30s"
            )
            
            if result.status.state != StatementState.SUCCEEDED:
                error = result.status.error.message if result.status.error else str(result.status.state)
                return {"success": False, "error": f"Query failed: {error}", "data": [], "columns": []}
            
            # Extract data
            data, columns = [], []
            if result.result and result.result.data_array:
                if result.manifest and result.manifest.schema and result.manifest.schema.columns:
                    columns = [col.name for col in result.manifest.schema.columns]
                
                data = [
                    dict(zip(columns, row)) if columns else {f"col_{i}": v for i, v in enumerate(row)}
                    for row in result.result.data_array
                ]
            
            logger.info(f"Query returned {len(data)} rows")
            return {"success": True, "data": data, "columns": columns, "row_count": len(data)}
            
        except Exception as e:
            logger.error(f"Query execution failed: {e}")
            return {"success": False, "error": str(e), "data": [], "columns": []}
    
    async def get_table_preview(self, table_name: str, limit: int = 15) -> Dict[str, Any]:
        """Get preview of a Databricks table"""
        return await self.execute_query(f"SELECT * FROM {table_name}", limit)
    
    async def execute_custom_query(self, query: str, limit: int = 15) -> Dict[str, Any]:
        """Execute custom SQL query with limit"""
        if "LIMIT" not in query.upper():
            query = f"({query}) LIMIT {limit}"
        return await self.execute_query(query)
