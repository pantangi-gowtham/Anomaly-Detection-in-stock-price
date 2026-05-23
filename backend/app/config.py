"""Application Configuration"""

from pydantic_settings import BaseSettings
from functools import lru_cache
import os


class Settings(BaseSettings):
    """Application settings from environment variables"""
    
    # FastAPI Configuration
    environment: str = os.getenv("ENVIRONMENT", "development")
    debug: bool = os.getenv("DEBUG", "True").lower() == "true"
    log_level: str = os.getenv("LOG_LEVEL", "DEBUG")
    
    # Server Configuration
    api_host: str = os.getenv("API_HOST", "0.0.0.0")
    api_port: int = int(os.getenv("API_PORT", "8000"))
    api_title: str = os.getenv("API_TITLE", "StockVision AI API")
    
    # CORS Configuration
    frontend_url: str = os.getenv("FRONTEND_URL", "http://localhost:5173")
    
    # MongoDB Configuration
    mongodb_url: str = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
    mongodb_db_name: str = os.getenv("MONGODB_DB_NAME", "stockvision_ai")
    
    # Stock Data Configuration
    default_lookback_days: int = int(os.getenv("DEFAULT_LOOKBACK_DAYS", "365"))
    anomaly_contamination: float = float(os.getenv("ANOMALY_CONTAMINATION", "0.03"))
    isolation_forest_estimators: int = int(os.getenv("ISOLATION_FOREST_ESTIMATORS", "150"))
    
    # Feature Flags
    enable_real_time_update: bool = os.getenv("ENABLE_REAL_TIME_UPDATE", "False").lower() == "true"
    cache_enabled: bool = os.getenv("CACHE_ENABLED", "True").lower() == "true"
    cache_ttl_seconds: int = int(os.getenv("CACHE_TTL_SECONDS", "3600"))
    
    class Config:
        env_file = ".env"
        case_sensitive = False


@lru_cache()
def get_settings() -> Settings:
    """Get cached settings instance"""
    return Settings()
