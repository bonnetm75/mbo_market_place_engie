"""
ENGIE Data Intelligence Marketplace - Entry Point
This module re-exports the FastAPI application from app.main for backwards compatibility.
The main application logic is in server/app/main.py
"""

import os
from pathlib import Path

# Load environment variables from .env file FIRST before any other imports
from dotenv import load_dotenv

# Look for .env file in project root (parent of server directory)
env_paths = [
    Path(__file__).parent.parent / ".env",  # Project root (../)
    Path(__file__).parent / ".env",  # Server root
    Path.cwd() / ".env",  # Current working directory
]

for env_path in env_paths:
    if env_path.exists():
        load_dotenv(env_path, override=True)
        print(f"✅ Loaded environment variables from: {env_path}")
        break
else:
    print("⚠️ No .env file found, using system environment variables")

# Re-export the app for uvicorn compatibility
from app.main import app

if __name__ == "__main__":
    import uvicorn
    import os
    
    port = int(os.environ.get("PORT", 8000))
    host = os.environ.get("HOST", "0.0.0.0")
    reload = os.environ.get("FASTAPI_ENV", "development") != "production"
    
    uvicorn.run(
        "app.main:app",
        host=host,
        port=port,
        reload=reload,
        log_level="info"
    )
