"""
Pydantic models for DataProduct data structures - ENGIE Data Intelligence Marketplace
"""

from typing import Dict, Any, List, Optional
from pydantic import BaseModel, Field


class CuratedProductItem(BaseModel):
    """Individual curated product item (genie, dashboard, app, agent)"""
    title: str = ""
    description: str = ""
    url: str = ""
    image: str = ""


class CuratedProducts(BaseModel):
    """Curated products associated with a data product"""
    genies: Optional[List[CuratedProductItem]] = None
    dashboards: Optional[List[CuratedProductItem]] = None
    apps: Optional[List[CuratedProductItem]] = None
    dataset: Optional[str] = None
    agents: Optional[List[CuratedProductItem]] = None


class Provider(BaseModel):
    """Provider information for a data product"""
    id: str
    name: str
    businessOwner: Optional[str] = None
    technicalOwner: Optional[str] = None


class DataProduct(BaseModel):
    """
    DataProduct model representing a data marketplace item.
    Matches the database schema in Lakebase.
    """
    # Core identifiers
    id: str
    dpIdentifier: Optional[str] = Field(default=None, description="Data product identifier")
    
    # Basic information
    title: str
    category: str  # UPPERCASE_SNAKE_CASE (e.g., "ELECTRICITY_GENERATION")
    description: str
    valueProposition: Optional[str] = Field(default=None, description="Value proposition of this data product")
    
    # Provider information
    provider: Provider
    
    # Data characteristics
    frequency: str = "MONTHLY"
    lastUpdated: str = Field(default="", description="Last update date")
    
    # Metrics
    downloadCount: int = Field(default=0, description="Number of downloads")
    qualityScore: int = Field(default=0, description="Data quality score (0-100)")
    rating: float = Field(default=0.0, description="User rating (0-5)")
    ratingsCount: int = Field(default=0, description="Number of ratings")
    
    # Sample data
    sampleAvailable: bool = Field(default=False, description="Whether sample data is available")
    sampleUrl: Optional[str] = Field(default=None, description="URL to sample data")
    
    # Visual
    previewImage: Optional[str] = Field(default=None, description="Preview image URL")
    
    # Metadata
    tags: List[str] = Field(default_factory=list, description="Tags for categorization")
    trending: bool = Field(default=False, description="Whether this is a trending data product")
    
    # Consumer persona - who this data product is designed for
    consumerPersona: Optional[List[str]] = Field(default=None, description="Target audience: DATA_CITIZEN, DATA_SPECIALIST, or both")
    
    # Associated curated products
    curatedProducts: Optional[CuratedProducts] = Field(default=None, description="Associated curated products")

    class Config:
        populate_by_name = True


class DataProductPreview(BaseModel):
    """Data product preview model with sample data"""
    dataproduct_id: str
    sample_data: List[Dict[str, Any]]
    columns: List[str]
    total_rows: Optional[int] = None
    preview_rows: int
    data_schema: Optional[Dict[str, Any]] = None
    last_updated: str
    data_source: str = "database"  # database, cache, mock


class DataProductStats(BaseModel):
    """Overall data product statistics"""
    total_dataproducts: int
    categories: List[Dict[str, Any]]
    providers: List[Dict[str, Any]]
    total_trending: int = 0
    last_updated: str


class DataProductQuery(BaseModel):
    """Data product query model for filtering and search"""
    category: Optional[str] = None
    provider: Optional[str] = None
    search_query: Optional[str] = None
    tags: List[str] = Field(default_factory=list)
    trending_only: bool = False


class DataProductMetrics(BaseModel):
    """Data product usage and performance metrics"""
    dataproduct_id: str
    views: int = 0
    downloads: int = 0
    queries: int = 0
    avg_query_time_ms: Optional[float] = None
    last_accessed: Optional[str] = None
    popularity_score: float = 0.0

