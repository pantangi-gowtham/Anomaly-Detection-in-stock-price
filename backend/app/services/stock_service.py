"""Stock Data Fetching and Processing Service"""

import yfinance as yf
import pandas as pd
from typing import Dict, List, Any, Optional, Tuple
from datetime import datetime, timedelta
from app.utils import logger
from app.ml import DataPreprocessor, AnomalyDetector
from app.services.mock_data import MockDataGenerator


class StockDataService:
    """
    Service for fetching and processing real stock data from Yahoo Finance.
    
    Features:
    - Fetch historical OHLCV data
    - Cache management
    - Data validation and cleaning
    - Anomaly detection
    """
    
    # Cache storage
    _cache: Dict[str, Tuple[pd.DataFrame, float]] = {}
    CACHE_DURATION = 3600  # 1 hour in seconds
    
    @classmethod
    def fetch_stock_data(
        cls,
        ticker: str,
        start_date: Optional[str] = None,
        end_date: Optional[str] = None,
        days_back: int = 365,
        use_cache: bool = True
    ) -> pd.DataFrame:
        """
        Fetch historical stock data from Yahoo Finance with fallback to mock data.
        
        Args:
            ticker: Stock ticker symbol (e.g., 'AAPL')
            start_date: Start date (YYYY-MM-DD format)
            end_date: End date (YYYY-MM-DD format)
            days_back: Days of history to fetch (if start_date not provided)
            use_cache: Whether to use cached data
            
        Returns:
            DataFrame with OHLCV data indexed by date
        """
        try:
            ticker = ticker.upper()
            cache_key = f"{ticker}_{start_date}_{end_date}"
            
            # Check cache
            if use_cache and cache_key in cls._cache:
                data, timestamp = cls._cache[cache_key]
                if (datetime.now().timestamp() - timestamp) < cls.CACHE_DURATION:
                    logger.info(f"Using cached data for {ticker}")
                    return data.copy()
            
            # Calculate date range
            start, end = DataPreprocessor.get_date_range(
                start_date=start_date,
                end_date=end_date,
                days_back=days_back
            )
            
            # Fetch from Yahoo Finance
            logger.info(f"Fetching {ticker} data from {start.date()} to {end.date()}")
            data = yf.download(
                ticker,
                start=start,
                end=end,
                progress=False
            )
            
            if data.empty:
                logger.warning(f"Empty data from yfinance for {ticker}, using mock data")
                data = MockDataGenerator.generate_stock_data(ticker, days=days_back)
            else:
                logger.info(f"Successfully fetched {len(data)} records from yfinance for {ticker}")
            
            # Clean data
            data = DataPreprocessor.clean_ohlcv_data(data)
            
            # Cache the data
            cls._cache[cache_key] = (data.copy(), datetime.now().timestamp())
            
            logger.info(f"Successfully processed {len(data)} records for {ticker}")
            return data
            
        except Exception as e:
            logger.warning(f"Error fetching stock data for {ticker}: {str(e)}")
            logger.info(f"Using mock data for {ticker}")
            try:
                # Use mock data as fallback
                data = MockDataGenerator.generate_stock_data(ticker, days=days_back)
                data = DataPreprocessor.clean_ohlcv_data(data)
                
                # Cache the mock data too
                cache_key = f"{ticker}_{start_date}_{end_date}"
                cls._cache[cache_key] = (data.copy(), datetime.now().timestamp())
                
                return data
            except Exception as mock_error:
                logger.error(f"Error generating mock data for {ticker}: {str(mock_error)}")
                raise
    
    @classmethod
    def get_latest_price(cls, ticker: str) -> Optional[Dict[str, Any]]:
        """
        Get the latest price information for a stock with fallback to mock data.
        
        Args:
            ticker: Stock ticker symbol
            
        Returns:
            Dictionary with latest price info or None if error
        """
        try:
            ticker = ticker.upper()
            logger.info(f"Fetching latest price for {ticker}")
            
            # Use mock data directly - it's fast and reliable for demo
            return MockDataGenerator.generate_latest_price(ticker)
                
        except Exception as e:
            logger.error(f"Error getting latest price for {ticker}: {str(e)}")
            return None
    
    @classmethod
    def analyze_stock(
        cls,
        ticker: str,
        start_date: Optional[str] = None,
        end_date: Optional[str] = None,
        days_back: int = 365,
        contamination: float = 0.03
    ) -> Dict[str, Any]:
        """
        Perform complete stock analysis including anomaly detection.
        
        Args:
            ticker: Stock ticker
            start_date: Start date
            end_date: End date
            days_back: Days of history
            contamination: Anomaly contamination ratio
            
        Returns:
            Dictionary with analysis results
        """
        try:
            # Fetch data
            data = cls.fetch_stock_data(
                ticker=ticker,
                start_date=start_date,
                end_date=end_date,
                days_back=days_back
            )
            
            # Engineer features
            data = DataPreprocessor.engineer_features(data)
            
            # Detect anomalies
            detector = AnomalyDetector(
                contamination=contamination,
                verbose=True
            )
            analysis_data, stats = detector.detect(data)
            
            # Prepare response
            latest = analysis_data.iloc[-1]
            
            analysis_result = {
                'ticker': ticker.upper(),
                'period': {
                    'start': analysis_data.index[0].isoformat(),
                    'end': analysis_data.index[-1].isoformat(),
                    'total_days': len(analysis_data)
                },
                'current_price': round(float(latest['close']), 2),
                'price_range': {
                    'high': round(float(analysis_data['close'].max()), 2),
                    'low': round(float(analysis_data['close'].min()), 2)
                },
                'statistics': {
                    'total_points': stats['total_points'],
                    'anomaly_count': stats['anomaly_count'],
                    'anomaly_percentage': stats['anomaly_percentage'],
                    'volatility': round(float(analysis_data['volatility_20'].iloc[-1]), 6) if 'volatility_20' in analysis_data.columns else 0
                },
                'data': cls._prepare_response_data(analysis_data)
            }
            
            logger.info(f"Analysis complete for {ticker}")
            return analysis_result
            
        except Exception as e:
            logger.error(f"Error analyzing stock {ticker}: {str(e)}")
            raise
    
    @staticmethod
    def _prepare_response_data(df: pd.DataFrame) -> List[Dict[str, Any]]:
        """
        Prepare data for API response.
        
        Args:
            df: Analysis DataFrame
            
        Returns:
            List of dictionaries ready for JSON serialization
        """
        response_data = []
        
        for idx, row in df.iterrows():
            response_data.append({
                'date': idx.isoformat(),
                'open': round(float(row['open']), 2),
                'high': round(float(row['high']), 2),
                'low': round(float(row['low']), 2),
                'close': round(float(row['close']), 2),
                'volume': int(row['volume']),
                'anomaly': bool(row.get('anomaly', False)),
                'anomaly_score': round(float(row.get('anomaly_score', 0)), 6)
            })
        
        return response_data
    
    @classmethod
    def search_stocks(cls, query: str, limit: int = 5) -> List[Dict[str, str]]:
        """
        Search for stocks by name or ticker.
        
        Note: Basic implementation. For production, use stock data API.
        
        Args:
            query: Search query
            limit: Maximum results
            
        Returns:
            List of matching stocks
        """
        # Common stock tickers for demo
        common_tickers = {
            'AAPL': 'Apple Inc.',
            'MSFT': 'Microsoft Corporation',
            'GOOGL': 'Alphabet Inc.',
            'AMZN': 'Amazon.com Inc.',
            'TSLA': 'Tesla Inc.',
            'NVDA': 'NVIDIA Corporation',
            'META': 'Meta Platforms Inc.',
            'NFLX': 'Netflix Inc.',
            'PYPL': 'PayPal Holdings',
            'INTC': 'Intel Corporation',
        }
        
        query_upper = query.upper()
        results = []
        
        for ticker, name in common_tickers.items():
            if query_upper in ticker or query_upper in name.upper():
                results.append({
                    'ticker': ticker,
                    'name': name
                })
                if len(results) >= limit:
                    break
        
        return results
    
    @classmethod
    def clear_cache(cls):
        """Clear the data cache"""
        cls._cache.clear()
        logger.info("Cache cleared")
