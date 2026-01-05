"""
DataProduct service for ENGIE Data Intelligence Marketplace
Handles CRUD operations, search, and statistics for data products
"""

import logging
from typing import Dict, Any, List, Optional
from datetime import datetime
from pathlib import Path
import json

from ..core.config import settings
from ..models.dataproduct import (
    DataProduct, 
    DataProductPreview, 
    DataProductStats,
    Provider,
    CuratedProducts,
    CuratedProductItem
)
from .database_service import DatabaseService
from .databricks_service import DatabricksService

logger = logging.getLogger(__name__)


def _parse_curated_products(raw: Any) -> Optional[CuratedProducts]:
    """Parse curatedProducts from database format"""
    if not raw or not isinstance(raw, dict):
        return None
    
    def parse_items(items_raw: Any) -> Optional[List[CuratedProductItem]]:
        if not items_raw or not isinstance(items_raw, list):
            return None
        return [
            CuratedProductItem(
                title=item.get("title", ""),
                description=item.get("description", ""),
                url=item.get("url", ""),
                image=item.get("image", "")
            )
            for item in items_raw if isinstance(item, dict)
        ]
    
    return CuratedProducts(
        genies=parse_items(raw.get("genies")),
        dashboards=parse_items(raw.get("dashboards")),
        apps=parse_items(raw.get("apps")),
        dataset=raw.get("dataset"),
        agents=parse_items(raw.get("agents"))
    )


def _row_to_dataproduct(row: Dict[str, Any]) -> DataProduct:
    """Transform a database row to a DataProduct model"""
    
    def get(primary: str, *fallbacks, default=None):
        """Get field value with fallback names"""
        if primary in row and row[primary] is not None:
            return row[primary]
        for fb in fallbacks:
            if fb in row and row[fb] is not None:
                return row[fb]
        return default
    
    # Parse provider
    provider_raw = get("provider", default={})
    if not isinstance(provider_raw, dict):
        provider_raw = {"id": "unknown", "name": "Unknown"}
    
    provider = Provider(
        id=str(provider_raw.get("id", "unknown")),
        name=str(provider_raw.get("name", "Unknown")),
        businessOwner=provider_raw.get("businessOwner"),
        technicalOwner=provider_raw.get("technicalOwner")
    )
    
    # Parse consumerPersona - ensure it's a list
    consumer_persona_raw = get("consumerPersona", "consumer_persona")
    consumer_persona = None
    if consumer_persona_raw:
        if isinstance(consumer_persona_raw, list):
            consumer_persona = consumer_persona_raw
        elif isinstance(consumer_persona_raw, str):
            # Handle comma-separated string format
            consumer_persona = [p.strip() for p in consumer_persona_raw.split(",") if p.strip()]
    
    return DataProduct(
        id=str(get("id", default="")),
        dpIdentifier=get("dpIdentifier", "dp_identifier"),
        title=str(get("title", default="")),
        category=str(get("category", default="UNKNOWN")),
        description=str(get("description", default="")),
        valueProposition=get("valueProposition", "value_proposition"),
        provider=provider,
        frequency=str(get("frequency", default="MONTHLY")),
        lastUpdated=str(get("lastUpdated", "last_updated", default="")),
        downloadCount=int(get("downloadCount", "download_count", default=0) or 0),
        qualityScore=int(get("qualityScore", "quality_score", default=0) or 0),
        rating=float(get("rating", default=0) or 0),
        ratingsCount=int(get("ratingsCount", "ratings_count", default=0) or 0),
        sampleAvailable=bool(get("sampleAvailable", "sample_available", default=False)),
        sampleUrl=get("sampleUrl", "sample_url"),
        previewImage=get("previewImage", "preview_image"),
        tags=list(get("tags", default=[]) or []),
        trending=bool(get("trending", default=False)),
        consumerPersona=consumer_persona,
        curatedProducts=_parse_curated_products(get("curatedProducts", "curated_products"))
    )


class DataProductService:
    """Service for data product operations"""
    
    def __init__(self, db_service: DatabaseService):
        self.db_service = db_service
        self.databricks_service = DatabricksService()
        self._table = settings.datasets_table
    
    # ─────────────────────────────────────────────────────────────
    # Public API
    # ─────────────────────────────────────────────────────────────
    
    async def get_dataproducts(
        self,
        page: int = 1,
        limit: int = 20,
        filters: Optional[Dict[str, Any]] = None
    ) -> Dict[str, Any]:
        """Get paginated list of data products"""
        dataproducts = await self._fetch_dataproducts(filters)
        
        total = len(dataproducts)
        start = (page - 1) * limit
        paginated = dataproducts[start:start + limit]
        
        return {"datasets": paginated, "total": total, "page": page, "limit": limit}
    
    async def get_dataproduct_by_id(self, dataproduct_id: str) -> Optional[DataProduct]:
        """Get a specific data product by ID"""
        try:
            result = await self.db_service.execute_query(
                f'SELECT * FROM {self._table} WHERE id = :id',
                {"id": dataproduct_id}
            )
            
            if result["success"] and result["data"]:
                return _row_to_dataproduct(result["data"][0])
            
            # Fallback: search in JSON data
            for dp in await self._get_fallback_dataproducts():
                if dp.id == dataproduct_id:
                    return dp
            
            return None
        except Exception as e:
            logger.error(f"Failed to get data product {dataproduct_id}: {e}")
            return None
    
    async def get_dataproduct_preview(self, dataproduct_id: str, limit: int = 15) -> Optional[DataProductPreview]:
        """Get preview data for a data product"""
        dataproduct = await self.get_dataproduct_by_id(dataproduct_id)
        if not dataproduct or not dataproduct.sampleUrl or not self.databricks_service.is_available:
            return None
        
        try:
            if dataproduct.sampleUrl.upper().strip().startswith("SELECT"):
                result = await self.databricks_service.execute_custom_query(dataproduct.sampleUrl, limit)
            else:
                result = await self.databricks_service.get_table_preview(dataproduct.sampleUrl, limit)
            
            if not result["success"]:
                return None
            
            return DataProductPreview(
                dataproduct_id=dataproduct_id,
                sample_data=result["data"],
                columns=result["columns"],
                preview_rows=len(result["data"]),
                last_updated=datetime.utcnow().isoformat(),
                data_source="databricks_sql_warehouse",
            )
        except Exception as e:
            logger.error(f"Failed to get preview for {dataproduct_id}: {e}")
            return None
    
    async def search_dataproducts(
        self, 
        query: str, 
        filters: Optional[Dict[str, Any]] = None,
        mode: str = "classic"
    ) -> Dict[str, Any]:
        """
        Search data products by query string.
        
        Args:
            query: Search query string
            filters: Optional filters (category, etc.)
            mode: Search mode - "classic" (keyword) or "semantic" (Genie AI)
            
        Returns:
            Dict with matching datasets
        """
        # Use semantic search if mode is semantic and Genie is available
        if mode == "semantic":
            return await self._semantic_search(query, filters)
        
        # Default to classic keyword search
        return await self._classic_search(query, filters)
    
    async def _semantic_search(self, query: str, filters: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        """
        Perform semantic search using Databricks Genie.
        Falls back to classic search if Genie is not available.
        """
        from .genie_service import get_genie_service
        
        genie = get_genie_service()
        
        if not genie.is_available:
            logger.warning("Genie not available, falling back to classic search")
            return await self._classic_search(query, filters)
        
        try:
            category_filter = filters.get("category") if filters else None
            result = await genie.semantic_search(query, category_filter)
            
            if not result.get("success"):
                logger.warning(f"Semantic search failed: {result.get('error')}, falling back to classic")
                return await self._classic_search(query, filters)
            
            # Convert raw results to DataProduct objects
            data = result.get("data", [])
            dataproducts = [_row_to_dataproduct(row) for row in data if row]
            
            return {
                "datasets": dataproducts,
                "search_mode": "semantic",
                "sql": result.get("sql"),
                "report_summary": result.get("report_summary"),
                "reasoning_steps": result.get("reasoning_steps", []),
                "is_final": result.get("is_final", True)
            }
            
        except Exception as e:
            logger.error(f"Semantic search error: {e}, falling back to classic")
            return await self._classic_search(query, filters)
    
    async def _classic_search(self, query: str, filters: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        """
        Classic keyword-based search.
        Searches through: title, description, valueProposition, tags, provider name, 
        and curated products (genies, dashboards, apps, agents).
        """
        all_dataproducts = await self._fetch_dataproducts(filters)
        
        # Split query into individual search terms
        search_terms = [term.strip().lower() for term in query.lower().split() if term.strip()]
        
        if not search_terms:
            return {"datasets": all_dataproducts, "search_mode": "classic"}
        
        def matches_dataproduct(dp: DataProduct) -> bool:
            """Check if all search terms are found in any searchable field"""
            # Build searchable text from all relevant fields
            searchable_parts = [
                dp.title.lower(),
                dp.description.lower(),
                (dp.valueProposition or "").lower(),
                dp.provider.name.lower() if dp.provider else "",
            ]
            
            # Add tags
            for tag in (dp.tags or []):
                searchable_parts.append(tag.lower())
            
            # Add curated products content
            if dp.curatedProducts:
                for items in [
                    dp.curatedProducts.genies,
                    dp.curatedProducts.dashboards,
                    dp.curatedProducts.apps,
                    dp.curatedProducts.agents
                ]:
                    if items:
                        for item in items:
                            searchable_parts.append(item.title.lower())
                            searchable_parts.append(item.description.lower())
            
            # Combine all parts into one searchable string
            searchable_text = " ".join(searchable_parts)
            
            # Check if ALL search terms are present
            return all(term in searchable_text for term in search_terms)
        
        matching = [dp for dp in all_dataproducts if matches_dataproduct(dp)]
        
        return {"datasets": matching, "search_mode": "classic"}
    
    async def get_dataproduct_stats(self) -> DataProductStats:
        """Get overall data product statistics"""
        try:
            stats = await self._get_db_stats()
            if stats:
                return stats
            return await self._compute_fallback_stats()
        except Exception as e:
            logger.error(f"Failed to get stats: {e}")
            return DataProductStats(
                total_dataproducts=0,
                categories=[],
                providers=[],
                last_updated=datetime.utcnow().isoformat(),
            )
    
    async def get_trending_dataproducts(self, limit: int = 6) -> List[DataProduct]:
        """Get trending data products"""
        try:
            result = await self.db_service.execute_query(
                f'SELECT * FROM {self._table} WHERE trending = true ORDER BY "downloadCount" DESC LIMIT :limit',
                {"limit": limit}
            )
            
            if result["success"] and result["data"]:
                return [_row_to_dataproduct(row) for row in result["data"]]
            
            all_dps = await self._fetch_dataproducts()
            trending = [dp for dp in all_dps if dp.trending]
            return sorted(trending, key=lambda x: x.downloadCount, reverse=True)[:limit]
        except Exception as e:
            logger.error(f"Failed to get trending: {e}")
            return []
    
    # ─────────────────────────────────────────────────────────────
    # Private helpers
    # ─────────────────────────────────────────────────────────────
    
    async def _fetch_dataproducts(self, filters: Optional[Dict[str, Any]] = None) -> List[DataProduct]:
        """Fetch data products from DB or fallback"""
        where_parts, params = [], {}
        
        if filters:
            if filters.get("category"):
                where_parts.append("category = :category")
                params["category"] = filters["category"]
            if filters.get("trending"):
                where_parts.append("trending = true")
        
        where_clause = f"WHERE {' AND '.join(where_parts)}" if where_parts else ""
        query = f'SELECT * FROM {self._table} {where_clause} ORDER BY "downloadCount" DESC'
        
        result = await self.db_service.execute_query(query, params)
        
        if result["success"] and result["data"]:
            return [_row_to_dataproduct(row) for row in result["data"]]
        
        # Fallback to JSON data
        dataproducts = await self._get_fallback_dataproducts()
        
        if filters:
            if filters.get("category"):
                dataproducts = [dp for dp in dataproducts if dp.category == filters["category"]]
            if filters.get("trending"):
                dataproducts = [dp for dp in dataproducts if dp.trending]
        
        return dataproducts
    
    async def _get_fallback_dataproducts(self) -> List[DataProduct]:
        """Load fallback data from JSON file"""
        json_path = Path(__file__).parent.parent.parent / "data" / "datasets.json"
        if not json_path.exists():
            return []
        
        try:
            with open(json_path, "r") as f:
                data = json.load(f)
            return [_row_to_dataproduct(item) for item in data]
        except Exception as e:
            logger.error(f"Failed to load fallback data: {e}")
            return []
    
    async def _get_db_stats(self) -> Optional[DataProductStats]:
        """Get stats from database"""
        try:
            total_result = await self.db_service.execute_query(
                f"SELECT COUNT(*) as count FROM {self._table}"
            )
            total = total_result["data"][0]["count"] if total_result["success"] and total_result["data"] else 0
            
            if total == 0:
                return None
            
            cat_result = await self.db_service.execute_query(
                f"SELECT category, COUNT(*) as count FROM {self._table} GROUP BY category ORDER BY count DESC"
            )
            categories = [{"name": r["category"], "count": r["count"]} for r in cat_result.get("data", [])] if cat_result["success"] else []
            
            prov_result = await self.db_service.execute_query(
                f"SELECT provider->>'name' as name, COUNT(*) as count FROM {self._table} GROUP BY provider->>'name' ORDER BY count DESC"
            )
            providers = [{"name": r["name"], "count": r["count"]} for r in prov_result.get("data", [])] if prov_result["success"] else []
            
            trending_result = await self.db_service.execute_query(
                f"SELECT COUNT(*) as count FROM {self._table} WHERE trending = true"
            )
            trending_count = trending_result["data"][0]["count"] if trending_result["success"] and trending_result["data"] else 0
            
            return DataProductStats(
                total_dataproducts=total,
                categories=categories,
                providers=providers,
                total_trending=trending_count,
                last_updated=datetime.utcnow().isoformat()
            )
        except Exception as e:
            logger.error(f"DB stats failed: {e}")
            return None
    
    async def _compute_fallback_stats(self) -> DataProductStats:
        """Compute stats from fallback JSON data"""
        dataproducts = await self._get_fallback_dataproducts()
        
        cat_counts: Dict[str, int] = {}
        prov_counts: Dict[str, int] = {}
        
        for dp in dataproducts:
            cat_counts[dp.category] = cat_counts.get(dp.category, 0) + 1
            provider_name = dp.provider.name if hasattr(dp.provider, 'name') else "Unknown"
            prov_counts[provider_name] = prov_counts.get(provider_name, 0) + 1
        
        return DataProductStats(
            total_dataproducts=len(dataproducts),
            categories=[{"name": k, "count": v} for k, v in cat_counts.items()],
            providers=[{"name": k, "count": v} for k, v in prov_counts.items()],
            total_trending=sum(1 for dp in dataproducts if dp.trending),
            last_updated=datetime.utcnow().isoformat()
        )


# Backward compatibility alias (can be removed later)
DatasetService = DataProductService

