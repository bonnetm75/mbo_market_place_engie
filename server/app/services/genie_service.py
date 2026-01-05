"""
Databricks Genie API service for semantic search
Implements both standard Genie API and Deep Research mode
Based on: https://docs.databricks.com/aws/en/genie/conversation-api
"""

import logging
import asyncio
import json
import httpx
from typing import Dict, Any, List, Optional
from dataclasses import dataclass, field, asdict

from .databricks_client import get_databricks_client, SDK_AVAILABLE

logger = logging.getLogger(__name__)


# Metaprompt to ensure Genie returns all columns
GENIE_METAPROMPT = """
IMPORTANT: When generating SQL queries:
1. Always SELECT * or include ALL columns from the data product table
2. Return the complete row data for matching records
3. The results will be used to display data product cards, so include: id, title, description, category, provider, tags, valueProposition, trending, rating, qualityScore, downloadCount, consumerPersona, curatedProducts, previewImage, frequency, lastUpdated
4. If filtering, ensure the WHERE clause matches the user's intent but still returns full rows
"""


@dataclass
class ResearchStep:
    """Represents a step in the Deep Research chain of thought"""
    type: str  # 'thinking', 'query', 'sub_question', 'report'
    title: str
    content: str = ""
    status: str = "pending"  # 'pending', 'running', 'completed'
    query: Optional[str] = None
    statement_id: Optional[str] = None
    statement_id_signature: Optional[str] = None


@dataclass 
class DeepResearchResult:
    """Result from Deep Research including chain of thought"""
    success: bool
    data: List[Dict[str, Any]] = field(default_factory=list)
    sql: Optional[str] = None
    report_summary: Optional[str] = None
    reasoning_steps: List[ResearchStep] = field(default_factory=list)
    error: Optional[str] = None
    is_final: bool = False
    
    def to_dict(self) -> Dict[str, Any]:
        return {
            "success": self.success,
            "data": self.data,
            "sql": self.sql,
            "report_summary": self.report_summary,
            "reasoning_steps": [asdict(step) for step in self.reasoning_steps],
            "error": self.error,
            "is_final": self.is_final
        }


class GenieService:
    """Databricks Genie service for semantic search using Conversation API."""
    
    def __init__(self):
        # Use shared client manager
        self._client_manager = get_databricks_client()
    
    @property
    def is_available(self) -> bool:
        """Check if Genie service is available"""
        return (
            SDK_AVAILABLE and 
            self._client_manager.is_available and 
            self._client_manager.has_genie
        )
    
    @property
    def _client(self):
        """Get the shared WorkspaceClient"""
        return self._client_manager.client
    
    @property
    def _host(self) -> Optional[str]:
        """Get the Databricks host URL"""
        return self._client_manager.host
    
    @property
    def _space_id(self) -> Optional[str]:
        """Get the Genie space ID"""
        return self._client_manager.genie_space_id
    
    def _get_auth_headers(self) -> Dict[str, str]:
        """Get authentication headers from shared client manager"""
        return self._client_manager.get_auth_headers()
    
    async def semantic_search(
        self, 
        query: str, 
        category_filter: Optional[str] = None,
        use_deep_research: bool = True
    ) -> Dict[str, Any]:
        """
        Perform semantic search using Databricks Genie API.
        
        Args:
            query: Natural language search query from user
            category_filter: Optional category to filter results
            use_deep_research: If True, use Deep Research mode (recommended)
            
        Returns:
            Dict with search results and metadata
        """
        if not self.is_available:
            logger.warning("Genie service not available, returning empty results")
            return {"success": False, "error": "Genie service not configured", "data": []}
        
        if use_deep_research:
            result = await self._deep_research_search(query, category_filter)
            return result.to_dict()
        else:
            return await self._standard_search(query, category_filter)
    
    # ─────────────────────────────────────────────────────────────
    # Deep Research Mode (Recommended)
    # ─────────────────────────────────────────────────────────────
    
    async def _deep_research_search(
        self,
        query: str,
        category_filter: Optional[str] = None
    ) -> DeepResearchResult:
        """
        Perform semantic search using Genie Deep Research mode.
        This mode provides chain of thought reasoning.
        """
        try:
            # Build enhanced query
            enhanced_query = self._build_enhanced_query(query, category_filter)
            
            # Step 1: Create Deep Research conversation
            conversation_id = await self._create_deep_research_conversation(enhanced_query)
            if not conversation_id:
                return DeepResearchResult(
                    success=False,
                    error="Failed to create Deep Research conversation"
                )
            
            # Step 2: Send message with Deep Research context
            message_id = await self._send_deep_research_message(conversation_id, enhanced_query)
            if not message_id:
                return DeepResearchResult(
                    success=False,
                    error="Failed to send Deep Research message"
                )
            
            # Step 3: Poll for results with chain of thought
            result = await self._poll_deep_research_results(conversation_id, message_id)
            return result
            
        except Exception as e:
            logger.error(f"Deep Research search failed: {e}")
            return DeepResearchResult(success=False, error=str(e))
    
    async def _create_deep_research_conversation(self, query: str) -> Optional[str]:
        """Create a new Deep Research conversation"""
        if not self._host or not self._space_id:
            logger.error(f"Missing configuration - host: {self._host}, space_id: {self._space_id}")
            return None
        
        url = f"{self._host}/api/2.0/data-rooms/{self._space_id}/conversations"
        headers = self._get_auth_headers()
        
        if not headers:
            logger.error("No authentication headers available")
            return None
        
        payload = {
            "title": query[:100],  # Truncate for title
            "model": "SMART_AI",
            "visibility": "PRIVATE",
            "conversation_type": "DEEP_RESEARCH"
        }
        
        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                response = await client.post(url, headers=headers, json=payload)
                
                if response.status_code != 200:
                    logger.error(f"Failed to create Deep Research conversation: {response.status_code} - {response.text}")
                    return None
                
                data = response.json()
                conversation_id = data.get("conversation_id") or data.get("id")
                logger.info(f"Created Deep Research conversation: {conversation_id}")
                return conversation_id
                
        except Exception as e:
            logger.error(f"Error creating Deep Research conversation: {e}")
            return None
    
    async def _send_deep_research_message(self, conversation_id: str, content: str) -> Optional[str]:
        """Send a message to the Deep Research conversation"""
        url = f"{self._host}/api/2.0/data-rooms/{self._space_id}/conversations/{conversation_id}/messages"
        headers = self._get_auth_headers()
        
        payload = {
            "content": content,
            "client_context": {
                "genie_app_context": {
                    "force_deep_research_planning": True,
                    "enable_verification": False
                }
            }
        }
        
        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                response = await client.post(url, headers=headers, json=payload)
                
                if response.status_code != 200:
                    logger.error(f"Failed to send Deep Research message: {response.status_code} - {response.text}")
                    return None
                
                data = response.json()
                message_id = data.get("message_id") or data.get("id")
                logger.info(f"Sent Deep Research message: {message_id}")
                return message_id
                
        except Exception as e:
            logger.error(f"Error sending Deep Research message: {e}")
            return None
    
    async def _poll_deep_research_results(
        self,
        conversation_id: str,
        message_id: str,
        max_attempts: int = 120,  # Deep Research can take longer
        poll_interval: float = 2.0,
        max_poll_interval: float = 5.0
    ) -> DeepResearchResult:
        """Poll for Deep Research results with chain of thought extraction"""
        url = f"{self._host}/api/2.0/data-rooms/{self._space_id}/conversations/{conversation_id}/messages/{message_id}"
        headers = self._get_auth_headers()
        
        current_interval = poll_interval
        
        for attempt in range(max_attempts):
            try:
                async with httpx.AsyncClient(timeout=30.0) as client:
                    response = await client.get(url, headers=headers)
                    
                    if response.status_code != 200:
                        logger.warning(f"Poll attempt {attempt + 1} failed: {response.status_code}")
                        await asyncio.sleep(current_interval)
                        continue
                    
                    data = response.json()
                    print(data)
                    status = data.get("status", "UNKNOWN")
                    is_final = data.get("is_final", False)
                    
                    logger.debug(f"Poll attempt {attempt + 1}: status={status}, is_final={is_final}")
                    
                    # Extract current reasoning steps
                    reasoning_steps = self._extract_reasoning_steps(data)
                    
                    if status == "COMPLETED" and is_final:
                        # Extract final results
                        return await self._extract_deep_research_results(data, reasoning_steps)
                    elif status in ["FAILED", "CANCELLED"]:
                        error_msg = data.get("error", {}).get("message", "Query failed")
                        return DeepResearchResult(
                            success=False,
                            error=error_msg,
                            reasoning_steps=reasoning_steps
                        )
                    
                    # Continue polling
                    await asyncio.sleep(current_interval)
                    current_interval = min(current_interval * 1.1, max_poll_interval)
                    
            except Exception as e:
                logger.warning(f"Poll attempt {attempt + 1} error: {e}")
                await asyncio.sleep(current_interval)
        
        return DeepResearchResult(
            success=False,
            error="Timeout waiting for Deep Research response"
        )
    
    def _extract_reasoning_steps(self, data: Dict[str, Any]) -> List[ResearchStep]:
        """Extract chain of thought reasoning steps from response"""
        steps = []
        attachments = data.get("attachments", [])
        
        for attachment in attachments:
            # Deep research report (initial or final)
            if "deep_research_report" in attachment:
                report = attachment["deep_research_report"]
                initial_question = report.get("initial_question", "")
                report_summary = report.get("report_summary", "")
                
                if report_summary:
                    steps.append(ResearchStep(
                        type="report",
                        title="Research Complete",
                        content=report_summary,
                        status="completed"
                    ))
                elif initial_question:
                    steps.append(ResearchStep(
                        type="thinking",
                        title="Analyzing Question",
                        content=f"Understanding: {initial_question}",
                        status="running"
                    ))
            
            # Sub-questions being investigated
            if "sub_question" in attachment:
                sub_q = attachment["sub_question"]
                title = sub_q.get("title", "Investigating...")
                # Clean up template markers
                title = title.replace("{{", "").replace("}}", "")
                steps.append(ResearchStep(
                    type="sub_question",
                    title=title,
                    status="running" if not sub_q.get("attachment_ids") else "completed"
                ))
            
            # Research thoughts (chain of thought)
            if "research_thought" in attachment:
                thought = attachment["research_thought"]
                steps.append(ResearchStep(
                    type="thinking",
                    title=thought.get("title", "Thinking..."),
                    content=thought.get("thought", ""),
                    status="completed"
                ))
            
            # Queries being executed
            if "query" in attachment:
                query_info = attachment["query"]
                steps.append(ResearchStep(
                    type="query",
                    title=query_info.get("title", "Executing Query"),
                    content=query_info.get("description", ""),
                    query=query_info.get("query"),
                    statement_id=query_info.get("statement_id"),
                    statement_id_signature=query_info.get("statement_id_signature"),
                    status="completed" if query_info.get("statement_id") else "running"
                ))
        
        return steps
    
    async def _extract_deep_research_results(
        self, 
        data: Dict[str, Any],
        reasoning_steps: List[ResearchStep]
    ) -> DeepResearchResult:
        """Extract final results from Deep Research response"""
        attachments = data.get("attachments", [])
        
        report_summary = None
        query_infos = []  # Store both statement_id and signature
        generated_sql = None
        
        for attachment in attachments:
            # Get report summary
            if "deep_research_report" in attachment:
                report = attachment["deep_research_report"]
                report_summary = report.get("report_summary")
            
            # Collect all query info (statement_id + signature)
            if "query" in attachment:
                query_info = attachment["query"]
                statement_id = query_info.get("statement_id")
                statement_id_signature = query_info.get("statement_id_signature")
                
                if statement_id:
                    query_infos.append({
                        "statement_id": statement_id,
                        "signature": statement_id_signature
                    })
                    if not generated_sql:
                        generated_sql = query_info.get("query")
        
        # Fetch results from the first query (main data query)
        query_results = []
        if query_infos:
            first_query = query_infos[0]
            query_results = await self._fetch_query_results(
                first_query["statement_id"],
                first_query.get("signature")
            )
        
        logger.info(f"Deep Research returned {len(query_results)} results")
        
        return DeepResearchResult(
            success=True,
            data=query_results,
            sql=generated_sql,
            report_summary=report_summary,
            reasoning_steps=reasoning_steps,
            is_final=True
        )
    
    # ─────────────────────────────────────────────────────────────
    # Standard Genie Mode (Fallback)
    # ─────────────────────────────────────────────────────────────
    
    async def _standard_search(
        self,
        query: str,
        category_filter: Optional[str] = None
    ) -> Dict[str, Any]:
        """Standard Genie search (non-Deep Research mode)"""
        try:
            enhanced_query = self._build_enhanced_query(query, category_filter)
            
            conversation_id = await self._start_conversation()
            if not conversation_id:
                return {"success": False, "error": "Failed to start conversation", "data": []}
            
            message_id = await self._send_message(conversation_id, enhanced_query)
            if not message_id:
                return {"success": False, "error": "Failed to send message", "data": []}
            
            result = await self._poll_for_results(conversation_id, message_id)
            return result
            
        except Exception as e:
            logger.error(f"Standard search failed: {e}")
            return {"success": False, "error": str(e), "data": []}
    
    def _build_enhanced_query(self, query: str, category_filter: Optional[str] = None) -> str:
        """Build query with metaprompt and optional category filter"""
        parts = [GENIE_METAPROMPT.strip()]
        
        if category_filter:
            parts.append(f"\nFilter by category: {category_filter}")
        
        parts.append(f"\n\nUser question: {query}")
        
        return "\n".join(parts)
    
    async def _start_conversation(self) -> Optional[str]:
        """Start a new standard Genie conversation"""
        url = f"{self._host}/api/2.0/genie/spaces/{self._space_id}/start-conversation"
        headers = self._get_auth_headers()
        
        if not headers:
            logger.error("No authentication headers available")
            return None
        
        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                response = await client.post(
                    url,
                    headers=headers,
                    json={"content": "Starting conversation for semantic search"}
                )
                
                if response.status_code != 200:
                    logger.error(f"Failed to start conversation: {response.status_code} - {response.text}")
                    return None
                
                data = response.json()
                conversation_id = data.get("conversation_id")
                logger.info(f"Started Genie conversation: {conversation_id}")
                return conversation_id
                
        except Exception as e:
            logger.error(f"Error starting conversation: {e}")
            return None
    
    async def _send_message(self, conversation_id: str, content: str) -> Optional[str]:
        """Send a message to the standard Genie conversation"""
        url = f"{self._host}/api/2.0/genie/spaces/{self._space_id}/conversations/{conversation_id}/messages"
        headers = self._get_auth_headers()
        
        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                response = await client.post(
                    url,
                    headers=headers,
                    json={"content": content}
                )
                
                if response.status_code != 200:
                    logger.error(f"Failed to send message: {response.status_code} - {response.text}")
                    return None
                
                data = response.json()
                message_id = data.get("message_id")
                logger.info(f"Sent message to Genie: {message_id}")
                return message_id
                
        except Exception as e:
            logger.error(f"Error sending message: {e}")
            return None
    
    async def _poll_for_results(
        self, 
        conversation_id: str, 
        message_id: str,
        max_attempts: int = 60,
        poll_interval: float = 2.0,
        max_poll_interval: float = 10.0
    ) -> Dict[str, Any]:
        """Poll for standard Genie results"""
        url = f"{self._host}/api/2.0/genie/spaces/{self._space_id}/conversations/{conversation_id}/messages/{message_id}"
        headers = self._get_auth_headers()
        
        current_interval = poll_interval
        
        for attempt in range(max_attempts):
            try:
                async with httpx.AsyncClient(timeout=30.0) as client:
                    response = await client.get(url, headers=headers)
                    
                    if response.status_code != 200:
                        logger.warning(f"Poll attempt {attempt + 1} failed: {response.status_code}")
                        await asyncio.sleep(current_interval)
                        current_interval = min(current_interval * 1.5, max_poll_interval)
                        continue
                    
                    data = response.json()
                    status = data.get("status", "UNKNOWN")
                    
                    if status == "COMPLETED":
                        return await self._extract_standard_results(data)
                    elif status in ["FAILED", "CANCELLED"]:
                        error_msg = data.get("error", {}).get("message", "Query failed")
                        return {"success": False, "error": error_msg, "data": []}
                    
                    await asyncio.sleep(current_interval)
                    current_interval = min(current_interval * 1.2, max_poll_interval)
                    
            except Exception as e:
                logger.warning(f"Poll attempt {attempt + 1} error: {e}")
                await asyncio.sleep(current_interval)
        
        return {"success": False, "error": "Timeout waiting for Genie response", "data": []}
    
    async def _extract_standard_results(self, message_data: Dict[str, Any]) -> Dict[str, Any]:
        """Extract query results from standard Genie message response"""
        try:
            attachments = message_data.get("attachments", [])
            
            generated_sql = None
            statement_id = None
            statement_id_signature = None
            
            for attachment in attachments:
                query_info = attachment.get("query")
                if query_info:
                    generated_sql = query_info.get("query")
                    statement_id = query_info.get("statement_id")
                    statement_id_signature = query_info.get("statement_id_signature")
                    break
            
            if not statement_id:
                query_result = message_data.get("query_result", {})
                statement_id = query_result.get("statement_id")
                statement_id_signature = query_result.get("statement_id_signature")
            
            if not statement_id:
                return {"success": True, "data": [], "sql": generated_sql, "count": 0}
            
            query_results = await self._fetch_query_results(statement_id, statement_id_signature)
            
            return {
                "success": True,
                "data": query_results,
                "sql": generated_sql,
                "count": len(query_results)
            }
            
        except Exception as e:
            logger.error(f"Error extracting results: {e}")
            return {"success": False, "error": str(e), "data": []}
    
    # ─────────────────────────────────────────────────────────────
    # Shared Utilities
    # ─────────────────────────────────────────────────────────────
    
    async def _fetch_query_results(
        self, 
        statement_id: str, 
        statement_id_signature: Optional[str] = None
    ) -> List[Dict[str, Any]]:
        """
        Fetch actual query results using the data-rooms query-result endpoint.
        
        Args:
            statement_id: The SQL statement ID from Genie query attachment
            statement_id_signature: The signed JWT token for authentication
            
        Returns:
            List of row dictionaries with column names as keys
        """
        if not self._client or not self._host or not self._space_id:
            logger.error("Databricks client not initialized")
            return []
        
        # Use the data-rooms query-result endpoint
        url = f"{self._host}/api/2.0/data-rooms/{self._space_id}/query-result/{statement_id}"
        if statement_id_signature:
            url += f"?statement_id_signature={statement_id_signature}"
        
        headers = self._get_auth_headers()
        
        if not headers:
            logger.error("No authentication headers available for fetching results")
            return []
        
        try:
            async with httpx.AsyncClient(timeout=60.0) as client:
                response = await client.get(url, headers=headers)
                
                if response.status_code != 200:
                    logger.error(f"Failed to fetch query results: {response.status_code} - {response.text[:500]}")
                    return []
                
                data = response.json()
                
                # Parse the statement_response wrapper
                statement_response = data.get("statement_response", {})
                status = statement_response.get("status", {})
                state = status.get("state")
                
                if state != "SUCCEEDED":
                    logger.warning(f"Statement not in SUCCEEDED state: {state}")
                    return []
                
                manifest = statement_response.get("manifest", {})
                result = statement_response.get("result", {})
                
                # Get column names from schema
                schema = manifest.get("schema", {})
                columns = schema.get("columns", [])
                column_names = [col.get("name", f"col_{i}") for i, col in enumerate(columns)]
                
                # Parse data_typed_array format
                # Each row is: {"values": [{"str": "value1"}, {"str": "value2"}, ...]}
                data_typed_array = result.get("data_typed_array", [])
                
                query_results = []
                for row_obj in data_typed_array:
                    values = row_obj.get("values", [])
                    row_dict = {}
                    
                    for i, col_name in enumerate(column_names):
                        if i < len(values):
                            # Extract value from typed object (e.g., {"str": "value"})
                            value_obj = values[i]
                            value = self._extract_typed_value(value_obj)
                            
                            # Parse JSON strings for complex fields
                            if isinstance(value, str) and (value.startswith('{') or value.startswith('[')):
                                try:
                                    value = json.loads(value)
                                except json.JSONDecodeError:
                                    pass
                            
                            row_dict[col_name] = value
                    
                    query_results.append(row_dict)
                
                logger.info(f"Fetched {len(query_results)} rows from statement {statement_id}")
                return query_results
                
        except Exception as e:
            logger.error(f"Error fetching query results: {e}")
            return []
    
    def _extract_typed_value(self, value_obj: Dict[str, Any]) -> Any:
        """
        Extract the actual value from Genie's typed value object.
        
        Genie returns values in format like:
        - {"str": "text value"}
        - {"int": 123}
        - {"double": 3.14}
        - {"bool": true}
        - {"null": null}
        """
        if not isinstance(value_obj, dict):
            return value_obj
        
        # Check common type keys
        for key in ['str', 'string', 'int', 'long', 'double', 'float', 'bool', 'boolean']:
            if key in value_obj:
                return value_obj[key]
        
        # Handle null
        if 'null' in value_obj:
            return None
        
        # If no known type, return the first value found
        if value_obj:
            return list(value_obj.values())[0]
        
        return None


# Singleton instance
_genie_service: Optional[GenieService] = None


def get_genie_service() -> GenieService:
    """Get or create Genie service singleton"""
    global _genie_service
    if _genie_service is None:
        _genie_service = GenieService()
    return _genie_service
