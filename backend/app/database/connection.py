"""Database Connection Module"""

from motor.motor_asyncio import AsyncClient, AsyncDatabase
from app.config import get_settings
from app.utils import logger
from typing import Optional

settings = get_settings()
_db_client: Optional[AsyncClient] = None
_db: Optional[AsyncDatabase] = None


async def connect_to_mongo():
    """Connect to MongoDB"""
    try:
        global _db_client, _db
        
        logger.info(f"Connecting to MongoDB: {settings.mongodb_db_name}")
        
        _db_client = AsyncClient(settings.mongodb_url)
        _db = _db_client[settings.mongodb_db_name]
        
        # Verify connection
        await _db_client.server_info()
        logger.info("Connected to MongoDB successfully")
        
    except Exception as e:
        logger.error(f"Failed to connect to MongoDB: {str(e)}")
        raise


async def close_mongo_connection():
    """Close MongoDB connection"""
    try:
        global _db_client
        
        if _db_client:
            _db_client.close()
            logger.info("Closed MongoDB connection")
            
    except Exception as e:
        logger.error(f"Error closing MongoDB connection: {str(e)}")


def get_database() -> AsyncDatabase:
    """Get the database instance"""
    if _db is None:
        raise RuntimeError("Database not connected. Call connect_to_mongo() first.")
    return _db
