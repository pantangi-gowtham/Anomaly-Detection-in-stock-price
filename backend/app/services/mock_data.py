"""Mock Data Generator for Stock Data"""

import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from typing import Dict, Any, List
from app.utils import logger


class MockDataGenerator:
    """Generate realistic mock stock price data for development/testing"""
    
    # Base prices for different tickers
    BASE_PRICES = {
        'AAPL': 195.50,
        'MSFT': 415.30,
        'GOOGL': 140.20,
        'AMZN': 185.75,
        'TSLA': 245.60,
        'NVDA': 875.30,
        'META': 520.40,
        'NFLX': 450.80,
        'PYPL': 65.20,
        'INTC': 42.50,
    }
    
    @staticmethod
    def generate_stock_data(
        ticker: str,
        days: int = 365,
        volatility: float = 0.02,
        seed: int = None
    ) -> pd.DataFrame:
        """
        Generate realistic OHLCV stock data using Geometric Brownian Motion.
        
        Args:
            ticker: Stock ticker symbol
            days: Number of days to generate
            volatility: Daily volatility (0.02 = 2%)
            seed: Random seed for reproducibility
            
        Returns:
            DataFrame with OHLCV data
        """
        if seed is not None:
            np.random.seed(seed)
        
        # Get base price
        base_price = MockDataGenerator.BASE_PRICES.get(ticker, 150.0)
        
        # Generate dates
        end_date = datetime.now().date()
        start_date = end_date - timedelta(days=days)
        dates = pd.date_range(start_date, end_date, freq='B')  # Business days only
        
        # Generate price movements using GBM
        n = len(dates)
        returns = np.random.normal(0.0005, volatility, n)  # Slight positive drift
        price_multipliers = np.cumprod(1 + returns)
        closes = base_price * price_multipliers
        
        # Generate OHLC
        opens = closes * (1 + np.random.normal(0, volatility * 0.5, n))
        highs = np.maximum(opens, closes) * (1 + np.abs(np.random.normal(0, volatility * 0.3, n)))
        lows = np.minimum(opens, closes) * (1 - np.abs(np.random.normal(0, volatility * 0.3, n)))
        
        # Generate volume
        base_volume = 50_000_000  # 50M shares
        volumes = base_volume * (1 + np.random.normal(0, 0.3, n))
        volumes = np.maximum(volumes, 1_000_000)  # Minimum 1M
        
        # Create DataFrame
        df = pd.DataFrame({
            'Open': opens,
            'High': highs,
            'Low': lows,
            'Close': closes,
            'Adj Close': closes,
            'Volume': volumes.astype(int)
        }, index=dates)
        
        logger.info(f"Generated mock data for {ticker}: {len(df)} days from {df.index[0].date()} to {df.index[-1].date()}")
        
        return df
    
    @staticmethod
    def generate_latest_price(ticker: str) -> Dict[str, Any]:
        """
        Generate latest price data for a stock.
        
        Args:
            ticker: Stock ticker symbol
            
        Returns:
            Dictionary with latest price info
        """
        # Generate 7 days of data to calculate change
        df = MockDataGenerator.generate_stock_data(ticker, days=7, seed=hash(ticker) % 2**31)
        
        current_row = df.iloc[-1]
        previous_row = df.iloc[-2]
        
        return {
            'ticker': ticker.upper(),
            'price': round(float(current_row['Close']), 2),
            'change': round(float(current_row['Close'] - previous_row['Close']), 2),
            'volume': int(current_row['Volume']),
            'timestamp': pd.Timestamp(df.index[-1]).isoformat()
        }
    
    @staticmethod
    def add_anomalies(
        df: pd.DataFrame,
        anomaly_percentage: float = 0.05
    ) -> pd.DataFrame:
        """
        Add artificial anomalies to data for realistic testing.
        
        Args:
            df: OHLCV DataFrame
            anomaly_percentage: Percentage of data points that are anomalies
            
        Returns:
            DataFrame with anomaly columns added
        """
        result = df.copy()
        n = len(result)
        n_anomalies = max(1, int(n * anomaly_percentage))
        
        # Randomly select anomaly indices
        anomaly_indices = np.random.choice(n, n_anomalies, replace=False)
        
        result['anomaly'] = False
        result['anomaly_score'] = 0.0
        
        # Add large price jumps as anomalies
        for idx in anomaly_indices:
            # Create a significant price jump
            jump = np.random.choice([-1, 1]) * np.random.uniform(0.05, 0.15)
            result.iloc[idx, result.columns.get_loc('Close')] *= (1 + jump)
            result.iloc[idx, result.columns.get_loc('anomaly')] = True
            result.iloc[idx, result.columns.get_loc('anomaly_score')] = -0.5
        
        return result
