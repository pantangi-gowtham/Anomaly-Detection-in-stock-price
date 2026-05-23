"""Anomaly Detection ML Module"""

import numpy as np
import pandas as pd
from sklearn.ensemble import IsolationForest
from typing import Tuple, Dict, Any
from app.utils import logger


class AnomalyDetector:
    """
    Isolation Forest based anomaly detector for stock price data.
    
    This detector identifies outliers in stock prices based on:
    - Price movements (OHLC data)
    - Trading volume
    - Price volatility patterns
    """
    
    def __init__(
        self,
        n_estimators: int = 150,
        contamination: float = 0.03,
        random_state: int = 42,
        verbose: bool = False
    ):
        """
        Initialize the anomaly detector.
        
        Args:
            n_estimators: Number of trees in isolation forest
            contamination: Expected proportion of outliers (0-0.5)
            random_state: Random seed for reproducibility
            verbose: Whether to log debug info
        """
        self.n_estimators = n_estimators
        self.contamination = contamination
        self.random_state = random_state
        self.verbose = verbose
        self.model = None
        self.feature_cols = ['open', 'high', 'low', 'close', 'volume']
        
    def train(self, df: pd.DataFrame) -> 'AnomalyDetector':
        """
        Train the Isolation Forest model on historical data.
        
        Args:
            df: DataFrame with columns: open, high, low, close, volume
            
        Returns:
            Self for method chaining
        """
        try:
            # Validate required columns
            if not all(col in df.columns for col in self.feature_cols):
                raise ValueError(f"Missing required columns: {self.feature_cols}")
            
            # Extract features
            features = df[self.feature_cols].copy()
            
            # Handle missing values
            features = features.fillna(features.mean())
            
            # Train model
            self.model = IsolationForest(
                n_estimators=self.n_estimators,
                contamination=self.contamination,
                random_state=self.random_state
            )
            self.model.fit(features)
            
            if self.verbose:
                logger.info(f"Model trained on {len(features)} samples")
            
            return self
            
        except Exception as e:
            logger.error(f"Error training anomaly detector: {str(e)}")
            raise
    
    def predict(self, df: pd.DataFrame) -> pd.DataFrame:
        """
        Detect anomalies in stock data.
        
        Args:
            df: DataFrame with OHLCV data
            
        Returns:
            DataFrame with 'anomaly' and 'anomaly_score' columns
        """
        if self.model is None:
            raise RuntimeError("Model not trained. Call train() first.")
        
        try:
            result_df = df.copy()
            features = result_df[self.feature_cols].fillna(result_df[self.feature_cols].mean())
            
            # Get predictions (-1 for anomalies, 1 for normal)
            predictions = self.model.predict(features)
            result_df['anomaly'] = predictions == -1
            
            # Get anomaly scores (lower = more anomalous)
            scores = self.model.score_samples(features)
            result_df['anomaly_score'] = scores
            
            if self.verbose:
                anomaly_count = (predictions == -1).sum()
                logger.info(f"Detected {anomaly_count} anomalies in {len(features)} samples")
            
            return result_df
            
        except Exception as e:
            logger.error(f"Error predicting anomalies: {str(e)}")
            raise
    
    def detect(self, df: pd.DataFrame) -> Tuple[pd.DataFrame, Dict[str, Any]]:
        """
        Train and detect anomalies in one step.
        
        Args:
            df: Stock price DataFrame
            
        Returns:
            Tuple of (DataFrame with anomalies, statistics dict)
        """
        self.train(df)
        result_df = self.predict(df)
        
        stats = self._calculate_statistics(result_df)
        return result_df, stats
    
    def _calculate_statistics(self, df: pd.DataFrame) -> Dict[str, Any]:
        """Calculate anomaly detection statistics"""
        anomalies = df[df['anomaly']]
        total = len(df)
        
        return {
            'total_points': total,
            'anomaly_count': len(anomalies),
            'anomaly_percentage': round((len(anomalies) / total * 100), 2) if total > 0 else 0,
            'anomaly_indices': anomalies.index.tolist() if len(anomalies) > 0 else [],
        }


def train_and_detect(
    df: pd.DataFrame,
    contamination: float = 0.03,
    n_estimators: int = 150
) -> Tuple[pd.DataFrame, Dict[str, Any]]:
    """
    Convenience function to train and detect anomalies in one call.
    
    Args:
        df: Stock price DataFrame
        contamination: Expected anomaly ratio
        n_estimators: Number of trees
        
    Returns:
        Tuple of (results DataFrame, statistics)
    """
    detector = AnomalyDetector(
        contamination=contamination,
        n_estimators=n_estimators,
        verbose=True
    )
    return detector.detect(df)
