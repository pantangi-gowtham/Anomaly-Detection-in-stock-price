"""Routes module initialization"""

from .stocks import router as stocks_router
from .health import router as health_router

__all__ = ["stocks_router", "health_router"]
