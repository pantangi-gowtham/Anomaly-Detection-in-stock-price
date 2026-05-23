"""Pydantic Models for API Requests and Responses"""

from pydantic import BaseModel, Field, validator
from typing import List, Dict, Any, Optional
from datetime import datetime


# Request Models
class StockSearchRequest(BaseModel):
    """Search request for stocks"""
    query: str = Field(..., min_length=1, max_length=50)
    limit: int = Field(5, ge=1, le=20)


class StockAnalysisRequest(BaseModel):
    """Stock analysis request"""
    ticker: str = Field(..., min_length=1, max_length=10)
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    days_back: int = Field(365, ge=1, le=2000)
    contamination: float = Field(0.03, ge=0.01, le=0.2)
    
    @validator('ticker')
    def ticker_must_be_alphanumeric(cls, v):
        if not v.replace('-', '').isalnum():
            raise ValueError('Ticker must be alphanumeric')
        return v.upper()


class WatchlistItem(BaseModel):
    """Watchlist item"""
    ticker: str = Field(..., min_length=1, max_length=10)
    added_at: datetime = Field(default_factory=datetime.utcnow)
    notes: Optional[str] = None


# Response Models
class StockPrice(BaseModel):
    """Stock price data point"""
    date: str
    open: float
    high: float
    low: float
    close: float
    volume: int
    anomaly: bool
    anomaly_score: float


class PriceRange(BaseModel):
    """Price range"""
    high: float
    low: float


class Statistics(BaseModel):
    """Analysis statistics"""
    total_points: int
    anomaly_count: int
    anomaly_percentage: float
    volatility: float


class PeriodInfo(BaseModel):
    """Period information"""
    start: str
    end: str
    total_days: int


class StockAnalysisResponse(BaseModel):
    """Complete stock analysis response"""
    ticker: str
    period: PeriodInfo
    current_price: float
    price_range: PriceRange
    statistics: Statistics
    data: List[StockPrice]


class SearchResult(BaseModel):
    """Search result"""
    ticker: str
    name: str


class SearchResponse(BaseModel):
    """Search response"""
    results: List[SearchResult]
    total: int


class LatestPrice(BaseModel):
    """Latest price information"""
    ticker: str
    price: float
    change: float
    volume: int
    timestamp: str


class ErrorResponse(BaseModel):
    """Error response"""
    error: str
    details: Optional[str] = None
    timestamp: datetime = Field(default_factory=datetime.utcnow)


class HealthResponse(BaseModel):
    """Health check response"""
    status: str
    version: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
