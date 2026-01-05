"""
FastAPI ENGIE Data Intelligence Marketplace Application

This application serves as a unified backend for the ENGIE data intelligence marketplace,
providing RESTful APIs and serving the React frontend. Built for deployment as a Databricks App
with integrated Databricks authentication and SQL Warehouse access.
"""

import os
from pathlib import Path
import logging
from contextlib import asynccontextmanager

# Load environment variables from .env file FIRST before any other imports
from dotenv import load_dotenv

# Look for .env file in project root (parent of server directory)
env_paths = [
    Path(__file__).parent.parent.parent / ".env",  # Project root
    Path(__file__).parent.parent / ".env",  # Server root
    Path.cwd() / ".env",  # Current working directory
]

for env_path in env_paths:
    if env_path.exists():
        load_dotenv(env_path, override=True)
        print(f"✅ Loaded environment variables from: {env_path}")
        break
else:
    print("⚠️ No .env file found, using system environment variables")

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware  
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

# Configure logging first
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

from .api import dataproducts, health, analytics, databricks, config, user, acl
from .services.database_service import DatabaseService

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan context manager"""
    logger.info("🚀 Starting ENGIE Data Intelligence Marketplace API")
    
    # Log key configuration (non-sensitive)
    logger.info(f"📌 Environment: {os.getenv('FASTAPI_ENV', 'development')}")
    logger.info(f"📌 Databricks Host: {os.getenv('DATABRICKS_HOST', 'not set')[:50] if os.getenv('DATABRICKS_HOST') else 'not set'}")
    logger.info(f"📌 Warehouse ID: {os.getenv('DATABRICKS_WAREHOUSE_ID', 'not set')}")
    logger.info(f"📌 Database Host: {os.getenv('PGHOST', 'not set')}")
    logger.info(f"📌 Databricks Profile: {os.getenv('DATABRICKS_PROFILE', 'not set')}")
    logger.info(f"📌 Datasets Table: {os.getenv('DATASETS_TABLE', 'engie_marketplace.datasets')}")
    logger.info(f"📌 ACL Table: {os.getenv('ACL_TABLE', 'engie_marketplace.dataproduct_permissions')}")
    
    # Initialize database service
    db_service = DatabaseService()
    app.state.db_service = db_service
    
    # Test database connection on startup
    try:
        await db_service.test_connection()
        logger.info("✅ Database connection successful")
    except Exception as e:
        logger.warning(f"⚠️ Database connection failed, using fallback: {e}")
    
    yield
    
    logger.info("🔄 Shutting down ENGIE Data Intelligence Marketplace API")

# Create FastAPI app
app = FastAPI(
    title="ENGIE Data Intelligence Marketplace API",
    description="Backend API for the ENGIE data intelligence marketplace platform. Built for Databricks Apps deployment with integrated frontend serving.",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc", 
    openapi_url="/api/openapi.json",
    lifespan=lifespan
)

# Configure CORS - more permissive for development
cors_origins = os.getenv("CORS_ORIGINS", "*").split(",") if os.getenv("CORS_ORIGINS") != "*" else ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routers
app.include_router(health.router, prefix="/api", tags=["Health"])
app.include_router(config.router, prefix="/api", tags=["Configuration"])
app.include_router(databricks.router, prefix="/api", tags=["Databricks"])
app.include_router(dataproducts.router, prefix="/api", tags=["DataProducts"])
app.include_router(analytics.router, prefix="/api", tags=["Analytics"])
app.include_router(user.router, prefix="/api", tags=["User"])
app.include_router(acl.router, prefix="/api", tags=["ACL"])

# Determine static directory - prioritize dist/ for Databricks Apps
static_dir = None
possible_static_dirs = [
    Path(__file__).parent.parent.parent / "dist",  # Databricks Apps build location
    Path(__file__).parent.parent.parent / "client" / "dist",  # Local development
]

for dir_path in possible_static_dirs:
    if dir_path.exists() and (dir_path / "index.html").exists():
        static_dir = dir_path
        logger.info(f"📁 Using static files from: {static_dir}")
        break

if static_dir:
    # Mount static assets (JS, CSS, images, etc.)
    app.mount("/assets", StaticFiles(directory=static_dir / "assets", check_dir=False), name="assets")
    app.mount("/static", StaticFiles(directory=static_dir, check_dir=False), name="static")
    
    @app.get("/{full_path:path}")
    async def serve_spa(full_path: str):
        """
        Serve React SPA for all non-API routes
        This handles client-side routing by serving index.html for unknown routes
        """
        # API routes should not be handled here
        if full_path.startswith("api/"):
            raise HTTPException(status_code=404, detail="API endpoint not found")
        
        # Try to serve the specific file first
        file_path = static_dir / full_path
        if file_path.is_file():
            return FileResponse(file_path)
        
        # For directories or unknown routes, serve index.html (SPA routing)
        index_path = static_dir / "index.html"
        if index_path.exists():
            return FileResponse(index_path)
        
        raise HTTPException(status_code=404, detail="File not found")

@app.get("/")
async def root():
    """
    Root endpoint - serves the React app if available, otherwise API info
    """
    if static_dir and (static_dir / "index.html").exists():
        return FileResponse(static_dir / "index.html")
    
    return {
        "message": "ENGIE Data Intelligence Marketplace API", 
        "status": "running",
        "version": "1.0.0",
        "endpoints": {
            "docs": "/api/docs",
            "health": "/api/health", 
            "dataproducts": "/api/dataproducts"
        },
        "frontend": "not_built" if not static_dir else "available"
    }

# Health check for load balancers (simple, no dependencies)
@app.get("/ping")
async def ping():
    """Simple ping endpoint for health checks"""
    return {"status": "ok"}

if __name__ == "__main__":
    import uvicorn
    
    port = int(os.getenv("PORT", "8000"))
    host = os.getenv("HOST", "0.0.0.0")
    reload = os.getenv("FASTAPI_ENV", "development") != "production"
    
    logger.info(f"🌐 Starting server on {host}:{port} (reload={reload})")
    
    uvicorn.run(
        "server.app.main:app",
        host=host,
        port=port,
        reload=reload,
        log_level="info"
    )

