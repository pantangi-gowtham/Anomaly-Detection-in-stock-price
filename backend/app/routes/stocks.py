"""Stock Analysis API Routes"""

from fastapi import APIRouter, HTTPException, Query
from typing import Optional
from app.models import (
    StockSearchRequest,
    StockAnalysisRequest,
    StockAnalysisResponse,
    SearchResponse,
    SearchResult,
    LatestPrice,
    ErrorResponse
)
from app.services import StockDataService
from app.utils import logger

router = APIRouter(prefix="/api/stocks", tags=["stocks"])


@router.get("/search", response_model=SearchResponse)
async def search_stocks(
    q: str = Query(..., min_length=1, max_length=50),
    limit: int = Query(5, ge=1, le=20)
):
    """
    Search for stocks by symbol or name.
    
    - **q**: Search query
    - **limit**: Maximum number of results
    
    Returns list of matching stocks.
    """
    try:
        logger.info(f"Searching stocks: {q}")
        results = StockDataService.search_stocks(query=q, limit=limit)
        
        return SearchResponse(
            results=[SearchResult(**r) for r in results],
            total=len(results)
        )
    except Exception as e:
        logger.error(f"Search error: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Search failed: {str(e)}"
        )


@router.get("/{ticker}/latest", response_model=LatestPrice)
async def get_latest_price(ticker: str):
    """
    Get the latest price for a stock.
    
    - **ticker**: Stock ticker symbol (e.g., 'AAPL')
    
    Returns latest price information.
    """
    try:
        logger.info(f"Fetching latest price for {ticker}")
        
        price_data = StockDataService.get_latest_price(ticker)
        
        if not price_data:
            raise HTTPException(
                status_code=404,
                detail=f"Stock {ticker} not found"
            )
        
        return LatestPrice(**price_data)
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching latest price: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Failed to fetch latest price: {str(e)}"
        )


@router.get("/{ticker}/analyze", response_model=StockAnalysisResponse)
async def analyze_stock(
    ticker: str,
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None),
    days_back: int = Query(365, ge=1, le=2000),
    contamination: float = Query(0.03, ge=0.01, le=0.2)
):
    """
    Perform anomaly detection analysis on a stock.
    
    - **ticker**: Stock ticker symbol
    - **start_date**: Start date (YYYY-MM-DD format)
    - **end_date**: End date (YYYY-MM-DD format)
    - **days_back**: Number of days of history (if start_date not provided)
    - **contamination**: Expected anomaly ratio (0.01-0.2)
    
    Returns detailed analysis with anomalies detected.
    """
    try:
        logger.info(f"Analyzing stock: {ticker}")
        
        analysis = StockDataService.analyze_stock(
            ticker=ticker,
            start_date=start_date,
            end_date=end_date,
            days_back=days_back,
            contamination=contamination
        )
        
        return StockAnalysisResponse(**analysis)
    
    except ValueError as e:
        logger.error(f"Validation error: {str(e)}")
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )
    except Exception as e:
        logger.error(f"Analysis error: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Analysis failed: {str(e)}"
        )


@router.get("/{ticker}", response_model=StockAnalysisResponse)
async def get_stock_data(
    ticker: str,
    days_back: int = Query(365, ge=1, le=2000)
):
    """
    Get stock data with default analysis parameters.
    
    - **ticker**: Stock ticker symbol
    - **days_back**: Number of days of history
    
    Shorthand for /analyze endpoint with default contamination.
    """
    return await analyze_stock(
        ticker=ticker,
        days_back=days_back,
        contamination=0.03
    )
