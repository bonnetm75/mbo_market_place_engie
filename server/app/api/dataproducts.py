"""
DataProduct management endpoints for ENGIE Data Intelligence Marketplace
"""

import json
import asyncio
from typing import Dict, Any, List, Optional
from datetime import datetime

from fastapi import APIRouter, Request, HTTPException, Depends, Query
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

from ..services.database_service import DatabaseService
from ..services.dataproduct_service import DataProductService
from ..services.genie_service import get_genie_service
from ..models.dataproduct import DataProduct, DataProductStats, DataProductPreview

router = APIRouter()


class DataProductListResponse(BaseModel):
    """Response model for dataproduct listing"""
    data: List[DataProduct]
    total: int
    page: int
    limit: int
    filters: Dict[str, Any] = {}


class ReasoningStep(BaseModel):
    """A step in the AI reasoning chain of thought"""
    type: str  # 'thinking', 'query', 'sub_question', 'report'
    title: str
    content: str = ""
    status: str = "pending"  # 'pending', 'running', 'completed'
    query: Optional[str] = None
    statement_id: Optional[str] = None


class DataProductSearchResponse(BaseModel):
    """Response model for dataproduct search"""
    data: List[DataProduct]
    total: int
    query: str
    filters: Dict[str, Any] = {}
    search_mode: str = "classic"
    generated_sql: Optional[str] = None
    # Deep Research fields
    report_summary: Optional[str] = None
    reasoning_steps: List[ReasoningStep] = []
    is_final: bool = True


def get_db_service(request: Request) -> DatabaseService:
    """Dependency to get database service from app state"""
    return getattr(request.app.state, 'db_service', DatabaseService())


def get_dataproduct_service(db_service: DatabaseService = Depends(get_db_service)) -> DataProductService:
    """Dependency to get dataproduct service"""
    return DataProductService(db_service)


@router.get("/dataproducts", response_model=DataProductListResponse)
async def list_dataproducts(
    page: int = Query(1, ge=1, description="Page number"),
    limit: int = Query(20, ge=1, le=100, description="Items per page"),
    category: Optional[str] = Query(None, description="Filter by category"),
    service: DataProductService = Depends(get_dataproduct_service)
) -> DataProductListResponse:
    """List dataproducts with pagination and filtering"""
    try:
        filters = {}
        if category:
            filters["category"] = category
            
        result = await service.get_dataproducts(page=page, limit=limit, filters=filters)
        
        return DataProductListResponse(
            data=result["datasets"],
            total=result["total"],
            page=page,
            limit=limit,
            filters=filters
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to retrieve dataproducts: {str(e)}")


@router.get("/dataproducts/search", response_model=DataProductSearchResponse)
async def search_dataproducts(
    q: str = Query(..., description="Search query"),
    category: Optional[str] = Query(None, description="Filter by category"),
    mode: str = Query("classic", description="Search mode: 'classic' (keyword) or 'semantic' (AI)"),
    service: DataProductService = Depends(get_dataproduct_service)
) -> DataProductSearchResponse:
    """
    Search dataproducts by query string.
    
    Modes:
    - classic: Keyword-based search across title, description, tags, etc.
    - semantic: AI-powered semantic search using Databricks Genie
    """
    try:
        filters = {}
        if category:
            filters["category"] = category
        
        # Validate mode
        if mode not in ["classic", "semantic"]:
            mode = "classic"
            
        result = await service.search_dataproducts(query=q, filters=filters, mode=mode)
        
        # Convert reasoning steps if present
        reasoning_steps = []
        for step in result.get("reasoning_steps", []):
            if isinstance(step, dict):
                reasoning_steps.append(ReasoningStep(**step))
            else:
                reasoning_steps.append(ReasoningStep(
                    type=step.type,
                    title=step.title,
                    content=step.content,
                    status=step.status,
                    query=step.query,
                    statement_id=step.statement_id
                ))
        
        return DataProductSearchResponse(
            data=result["datasets"],
            total=len(result["datasets"]),
            query=q,
            filters=filters,
            search_mode=result.get("search_mode", mode),
            generated_sql=result.get("sql") or result.get("generated_sql"),
            report_summary=result.get("report_summary"),
            reasoning_steps=reasoning_steps,
            is_final=result.get("is_final", True)
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Search failed: {str(e)}")


@router.get("/dataproducts/search/stream")
async def search_dataproducts_stream(
    q: str = Query(..., description="Search query"),
    category: Optional[str] = Query(None, description="Filter by category"),
    db_service: DatabaseService = Depends(get_db_service)
):
    """
    Stream semantic search results with Server-Sent Events.
    Provides real-time chain of thought updates.
    """
    async def generate_events():
        genie = get_genie_service()
        
        if not genie.is_available:
            # Fallback to classic search
            yield f"data: {json.dumps({'type': 'fallback', 'message': 'Genie not available'})}\n\n"
            service = DataProductService(db_service)
            result = await service._classic_search(q, {"category": category} if category else None)
            yield f"data: {json.dumps({'type': 'results', 'data': [dp.dict() for dp in result['datasets']], 'is_final': True})}\n\n"
            return
        
        try:
            # Build query
            category_filter = category
            enhanced_query = genie._build_enhanced_query(q, category_filter)
            
            # Step 1: Create conversation
            yield f"data: {json.dumps({'type': 'step', 'step': {'type': 'thinking', 'title': 'Starting Deep Research', 'status': 'running'}})}\n\n"
            
            conversation_id = await genie._create_deep_research_conversation(enhanced_query)
            if not conversation_id:
                yield f"data: {json.dumps({'type': 'error', 'message': 'Failed to create conversation'})}\n\n"
                return
            
            yield f"data: {json.dumps({'type': 'step', 'step': {'type': 'thinking', 'title': 'Starting Deep Research', 'status': 'completed'}})}\n\n"
            
            # Step 2: Send message
            yield f"data: {json.dumps({'type': 'step', 'step': {'type': 'thinking', 'title': 'Analyzing your question', 'status': 'running'}})}\n\n"
            
            message_id = await genie._send_deep_research_message(conversation_id, enhanced_query)
            if not message_id:
                yield f"data: {json.dumps({'type': 'error', 'message': 'Failed to send message'})}\n\n"
                return
            
            yield f"data: {json.dumps({'type': 'step', 'step': {'type': 'thinking', 'title': 'Analyzing your question', 'status': 'completed'}})}\n\n"
            
            # Step 3: Poll and stream reasoning steps
            import httpx
            url = f"{genie._host}/api/2.0/data-rooms/{genie._space_id}/conversations/{conversation_id}/messages/{message_id}"
            headers = genie._get_auth_headers()
            
            seen_steps = set()
            poll_interval = 1.5
            max_attempts = 120
            
            for attempt in range(max_attempts):
                async with httpx.AsyncClient(timeout=30.0) as client:
                    response = await client.get(url, headers=headers)
                    
                    if response.status_code != 200:
                        await asyncio.sleep(poll_interval)
                        continue
                    
                    data = response.json()
                    status = data.get("status", "UNKNOWN")
                    is_final = data.get("is_final", False)
                    
                    # Extract and stream new reasoning steps
                    steps = genie._extract_reasoning_steps(data)
                    for step in steps:
                        step_key = f"{step.type}:{step.title}"
                        if step_key not in seen_steps:
                            seen_steps.add(step_key)
                            step_dict = {
                                'type': step.type,
                                'title': step.title,
                                'content': step.content,
                                'status': step.status,
                                'query': step.query
                            }
                            yield f"data: {json.dumps({'type': 'step', 'step': step_dict})}\n\n"
                    
                    if status == "COMPLETED" and is_final:
                        # Extract final results
                        result = await genie._extract_deep_research_results(data, steps)
                        
                        # Convert to DataProduct and serialize
                        from ..services.dataproduct_service import _row_to_dataproduct
                        dataproducts = []
                        for row in result.data:
                            try:
                                dp = _row_to_dataproduct(row)
                                dataproducts.append(dp.dict())
                            except Exception:
                                pass
                        
                        yield f"data: {json.dumps({'type': 'results', 'data': dataproducts, 'report_summary': result.report_summary, 'sql': result.sql, 'is_final': True})}\n\n"
                        return
                    
                    if status in ["FAILED", "CANCELLED"]:
                        yield f"data: {json.dumps({'type': 'error', 'message': 'Search failed'})}\n\n"
                        return
                    
                    await asyncio.sleep(poll_interval)
            
            yield f"data: {json.dumps({'type': 'error', 'message': 'Timeout waiting for results'})}\n\n"
            
        except Exception as e:
            yield f"data: {json.dumps({'type': 'error', 'message': str(e)})}\n\n"
    
    return StreamingResponse(
        generate_events(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no"
        }
    )


@router.get("/dataproducts/stats", response_model=DataProductStats)
async def get_dataproduct_stats(
    service: DataProductService = Depends(get_dataproduct_service)
) -> DataProductStats:
    """Get overall dataproduct statistics"""
    try:
        return await service.get_dataproduct_stats()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to retrieve statistics: {str(e)}")


@router.get("/dataproducts/{dataproduct_id}", response_model=DataProduct)
async def get_dataproduct(
    dataproduct_id: str,
    service: DataProductService = Depends(get_dataproduct_service)
) -> DataProduct:
    """Get a specific dataproduct by ID"""
    try:
        dataproduct = await service.get_dataproduct_by_id(dataproduct_id)
        if not dataproduct:
            raise HTTPException(status_code=404, detail="DataProduct not found")
        return dataproduct
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to retrieve dataproduct: {str(e)}")


@router.get("/dataproducts/{dataproduct_id}/preview")
async def get_dataproduct_preview(
    dataproduct_id: str,
    limit: int = Query(15, ge=1, le=100, description="Number of sample rows"),
    format: str = Query("detailed", description="Response format: 'detailed' or 'simple'"),
    service: DataProductService = Depends(get_dataproduct_service)
):
    """Get preview data for a specific dataproduct"""
    try:
        preview = await service.get_dataproduct_preview(dataproduct_id, limit=limit)
        
        if not preview:
            if format == "simple":
                return {"data": [], "columns": [], "error": "DataProduct not found or preview unavailable"}
            raise HTTPException(status_code=404, detail="DataProduct not found or preview unavailable")
        
        if format == "simple":
            return {"data": preview.sample_data, "columns": preview.columns, "error": None}
        return preview
    except HTTPException:
        raise
    except Exception as e:
        if format == "simple":
            return {"data": [], "columns": [], "error": str(e)}
        raise HTTPException(status_code=500, detail=f"Failed to retrieve preview: {str(e)}")


@router.post("/dataproducts/refresh")
async def refresh_cache() -> Dict[str, Any]:
    """Refresh dataproduct cache"""
    return {
        "status": "success",
        "message": "Cache refresh requested",
        "timestamp": datetime.utcnow().isoformat()
    }


class ExecuteQueryRequest(BaseModel):
    """Request model for SQL query execution"""
    sql: str


@router.post("/execute-query")
async def execute_query(
    query_request: ExecuteQueryRequest,
    db_service: DatabaseService = Depends(get_db_service)
) -> Dict[str, Any]:
    """Execute a SQL query against the database"""
    try:
        result = await db_service.execute_query(query_request.sql)
        if result["success"]:
            return {"data": result["data"], "columns": result["columns"], "error": None}
        return {"data": [], "columns": [], "error": result.get("error", "Query failed")}
    except Exception as e:
        return {"data": [], "columns": [], "error": str(e)}

