"""
Services for ENGIE Data Intelligence Marketplace
"""

from .database_service import DatabaseService
from .databricks_service import DatabricksService
from .dataproduct_service import DataProductService

# Backward compatibility alias
DatasetService = DataProductService

__all__ = [
    'DatabaseService',
    'DatabricksService',
    'DataProductService',
    'DatasetService',  # deprecated
]
