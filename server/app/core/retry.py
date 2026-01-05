"""
Retry utilities for database and API operations
Shared retry decorators with exponential backoff
"""

import asyncio
import logging
from dataclasses import dataclass
from functools import wraps
from typing import Callable, Tuple, Optional

logger = logging.getLogger(__name__)


@dataclass
class RetryConfig:
    """Configuration for retry behavior"""
    max_retries: int = 3
    initial_delay: float = 1.0
    exponential_base: int = 2
    # Keywords that trigger a retry (connection/auth issues)
    retry_keywords: Tuple[str, ...] = (
        'connection', 'auth', 'credential', 'token',
        'expired', 'invalid', 'timeout', 'closed',
        'lost connection', 'server closed', 'database',
        'unauthorized', 'forbidden', 'invalid_token'
    )


def retry_on_error(
    config: Optional[RetryConfig] = None,
    refresh_method: Optional[str] = None
):
    """
    Decorator to retry async operations with exponential backoff.
    
    Args:
        config: RetryConfig instance with retry settings
        refresh_method: Name of method to call before retry (e.g., '_refresh_connection')
    
    Usage:
        @retry_on_error(config=RetryConfig(max_retries=3), refresh_method='_refresh_connection')
        async def my_database_operation(self):
            ...
    """
    if config is None:
        config = RetryConfig()
    
    def decorator(func: Callable):
        @wraps(func)
        async def wrapper(self, *args, **kwargs):
            last_exception = None
            delay = config.initial_delay
            
            for attempt in range(config.max_retries):
                try:
                    return await func(self, *args, **kwargs)
                except Exception as e:
                    last_exception = e
                    error_msg = str(e).lower()
                    error_type = type(e).__name__
                    
                    # Check if error is retryable
                    is_retryable = (
                        any(keyword in error_msg for keyword in config.retry_keywords) or
                        error_type in ('DisconnectionError', 'OperationalError', 'TimeoutError')
                    )
                    
                    if is_retryable and attempt < config.max_retries - 1:
                        logger.warning(
                            f"{func.__name__} failed (attempt {attempt + 1}/{config.max_retries}): {e}"
                        )
                        
                        # Call refresh method if specified
                        if refresh_method and hasattr(self, refresh_method):
                            logger.info(f"Calling {refresh_method} before retry...")
                            refresh_func = getattr(self, refresh_method)
                            if asyncio.iscoroutinefunction(refresh_func):
                                await refresh_func()
                            else:
                                refresh_func()
                        
                        await asyncio.sleep(delay)
                        delay *= config.exponential_base
                        continue
                    else:
                        # Non-retryable error or retries exhausted
                        raise e
            
            # All retries exhausted
            logger.error(f"All {config.max_retries} retries exhausted for {func.__name__}")
            raise last_exception
        
        return wrapper
    return decorator

