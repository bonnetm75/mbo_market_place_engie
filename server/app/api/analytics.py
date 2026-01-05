"""
Analytics endpoints with caching
ENGIE Data Intelligence Marketplace
"""

import time
from typing import Dict, Any
from dataclasses import dataclass

from fastapi import APIRouter, Depends, Request, HTTPException

from ..services.database_service import DatabaseService
from ..services.dataproduct_service import DataProductService

router = APIRouter()


@dataclass
class CachedData:
    """Simple in-memory cache with TTL"""
    data: Any = None
    timestamp: float = 0
    ttl_seconds: int = 3600  # 1 hour default


# Global cache for category counts
_category_counts_cache = CachedData()


def get_db_service(request: Request) -> DatabaseService:
    return getattr(request.app.state, 'db_service', DatabaseService())


def get_dataproduct_service(db_service: DatabaseService = Depends(get_db_service)) -> DataProductService:
    return DataProductService(db_service)


def is_cache_valid(cache: CachedData) -> bool:
    """Check if cache is still valid"""
    if cache.data is None:
        return False
    return (time.time() - cache.timestamp) < cache.ttl_seconds


@router.get("/analytics/summary")
async def analytics_summary(service: DataProductService = Depends(get_dataproduct_service)) -> Dict[str, Any]:
    """Return high-level analytics inferred from available data."""
    try:
        stats = await service.get_dataproduct_stats()
        return {
            "totalDataProducts": stats.total_dataproducts,
            "totalProviders": len(stats.providers or []),
            "totalTrending": stats.total_trending,
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to compute analytics: {str(e)}")


@router.get("/analytics/category-counts")
async def get_category_counts(
    force_refresh: bool = False,
    service: DataProductService = Depends(get_dataproduct_service)
) -> Dict[str, Any]:
    """
    Return count of dataproducts per category.
    Results are cached for 1 hour to improve performance.
    """
    global _category_counts_cache
    
    # Return cached data if valid
    if not force_refresh and is_cache_valid(_category_counts_cache):
        cache_age = int(time.time() - _category_counts_cache.timestamp)
        return {**_category_counts_cache.data, "cached": True, "cache_age_seconds": cache_age}
    
    try:
        stats = await service.get_dataproduct_stats()
        
        counts = {cat["name"]: cat["count"] for cat in (stats.categories or [])}
        result = {"counts": counts, "total": stats.total_dataproducts}
        
        # Update cache
        _category_counts_cache.data = result
        _category_counts_cache.timestamp = time.time()
        
        return {**result, "cached": False, "cache_age_seconds": 0}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to get category counts: {str(e)}")


@router.post("/analytics/invalidate-cache")
async def invalidate_cache() -> Dict[str, str]:
    """Invalidate the category counts cache"""
    global _category_counts_cache
    _category_counts_cache = CachedData()
    return {"status": "ok", "message": "Cache invalidated"}
