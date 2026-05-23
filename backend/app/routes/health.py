"""Health Check Routes"""

from fastapi import APIRouter
from app.models import HealthResponse
from app import __version__
from app.utils import logger

router = APIRouter(prefix="/api", tags=["health"])


@router.get("/health", response_model=HealthResponse)
async def health_check():
    """
    Health check endpoint.
    
    Returns the API status and version.
    """
    logger.debug("Health check requested")
    return HealthResponse(
        status="healthy",
        version=__version__
    )
