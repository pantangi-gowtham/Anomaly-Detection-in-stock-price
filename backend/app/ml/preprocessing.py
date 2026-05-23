"""Data Preprocessing Module"""

import pandas as pd
import numpy as np
from typing import Tuple, Dict, Any
from datetime import datetime, timedelta
from app.utils import logger


class DataPreprocessor:
    """
    Preprocessing utilities for stock price data.
    
    Handles:
    - Data normalization and scaling
    - Missing value imputation
    - Outlier detection and handling
    - Feature engineering
    - Date range filtering
    """
    
    @staticmethod
    def clean_ohlcv_data(
        df: pd.DataFrame,
        fill_method: str = 'forward'
    ) -> pd.DataFrame:
        """
        Clean OHLCV (Open, High, Low, Close, Volume) data.
        
        Args:
            df: Raw OHLCV DataFrame
            fill_method: How to handle missing values ('forward', 'backward', 'interpolate')
            
        Returns:
            Cleaned DataFrame
        """
        try:
            result = df.copy()
            
            # Ensure date index
            if not isinstance(result.index, pd.DatetimeIndex):
                if 'date' in result.columns:
                    result['date'] = pd.to_datetime(result['date'])
                    result.set_index('date', inplace=True)
                else:
                    result.index = pd.to_datetime(result.index)
            
            # Rename columns to lowercase
            result.columns = result.columns.str.lower()
            
            # Required columns
            required_cols = ['open', 'high', 'low', 'close', 'volume']
            if not all(col in result.columns for col in required_cols):
                raise ValueError(f"Missing required columns: {required_cols}")
            
            # Remove duplicates
            result = result[~result.index.duplicated(keep='first')]
            
            # Handle missing values
            if fill_method == 'forward':
                result = result.fillna(method='ffill').fillna(method='bfill')
            elif fill_method == 'interpolate':
                result = result.interpolate(method='linear')
            else:
                result = result.fillna(method='ffill').fillna(method='bfill')
            
            # Validate price relationships (High >= Low, High >= Close, Low <= Close)
            result['high'] = result[['high', 'open', 'close']].max(axis=1)
            result['low'] = result[['low', 'open', 'close']].min(axis=1)
            
            # Remove rows with invalid data
            result = result[(result['volume'] >= 0) & (result['close'] > 0)]
            
            # Sort by date
            result = result.sort_index()
            
            logger.info(f"Cleaned data: {len(result)} valid records")
            return result
            
        except Exception as e:
            logger.error(f"Error cleaning data: {str(e)}")
            raise
    
    @staticmethod
    def engineer_features(df: pd.DataFrame) -> pd.DataFrame:
        """
        Engineer technical indicators and features.
        
        Args:
            df: OHLCV DataFrame
            
        Returns:
            DataFrame with engineered features
        """
        try:
            result = df.copy()
            
            # Price-based features
            result['returns'] = result['close'].pct_change()
            result['price_range'] = result['high'] - result['low']
            result['price_change'] = result['close'] - result['open']
            result['high_low_ratio'] = result['high'] / (result['low'] + 1e-8)
            
            # Volume features
            result['volume_sma20'] = result['volume'].rolling(window=20, min_periods=1).mean()
            result['volume_ratio'] = result['volume'] / (result['volume_sma20'] + 1e-8)
            
            # Volatility
            result['volatility_20'] = result['returns'].rolling(window=20, min_periods=1).std()
            
            # Simple moving averages
            result['sma_20'] = result['close'].rolling(window=20, min_periods=1).mean()
            result['sma_50'] = result['close'].rolling(window=50, min_periods=1).mean()
            
            # Handle inf and NaN values
            result = result.replace([np.inf, -np.inf], np.nan)
            result = result.fillna(0)
            
            logger.info(f"Engineered {len(result.columns) - 5} new features")
            return result
            
        except Exception as e:
            logger.error(f"Error engineering features: {str(e)}")
            raise
    
    @staticmethod
    def normalize_features(
        df: pd.DataFrame,
        feature_cols: list = None
    ) -> Tuple[pd.DataFrame, Dict[str, Dict[str, float]]]:
        """
        Normalize features using min-max scaling.
        
        Args:
            df: DataFrame with features
            feature_cols: Columns to normalize (default: all numeric)
            
        Returns:
            Tuple of (normalized DataFrame, scaling parameters)
        """
        try:
            if feature_cols is None:
                feature_cols = df.select_dtypes(include=[np.number]).columns.tolist()
            
            result = df.copy()
            scaling_params = {}
            
            for col in feature_cols:
                if col in result.columns:
                    min_val = result[col].min()
                    max_val = result[col].max()
                    
                    if max_val > min_val:
                        result[col] = (result[col] - min_val) / (max_val - min_val)
                    else:
                        result[col] = 0
                    
                    scaling_params[col] = {
                        'min': float(min_val),
                        'max': float(max_val)
                    }
            
            logger.info(f"Normalized {len(feature_cols)} features")
            return result, scaling_params
            
        except Exception as e:
            logger.error(f"Error normalizing features: {str(e)}")
            raise
    
    @staticmethod
    def get_date_range(
        start_date: str = None,
        end_date: str = None,
        days_back: int = 365
    ) -> Tuple[datetime, datetime]:
        """
        Calculate date range for data fetching.
        
        Args:
            start_date: Start date (YYYY-MM-DD format)
            end_date: End date (YYYY-MM-DD format)
            days_back: If start_date not provided, fetch this many days back
            
        Returns:
            Tuple of (start_date, end_date) as datetime objects
        """
        try:
            if end_date:
                end = pd.to_datetime(end_date)
            else:
                end = datetime.now()
            
            if start_date:
                start = pd.to_datetime(start_date)
            else:
                start = end - timedelta(days=days_back)
            
            if start > end:
                start, end = end, start
            
            logger.info(f"Date range: {start.date()} to {end.date()}")
            return start, end
            
        except Exception as e:
            logger.error(f"Error calculating date range: {str(e)}")
            raise
