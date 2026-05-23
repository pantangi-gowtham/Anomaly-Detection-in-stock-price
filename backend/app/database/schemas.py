"""MongoDB Schemas"""

from typing import Optional, List
from datetime import datetime


class WatchlistSchema:
    """Watchlist collection schema"""
    collection_name = "watchlists"
    
    schema = {
        "userId": str,
        "ticker": str,
        "name": str,
        "addedAt": datetime,
        "notes": Optional[str],
        "alerts": {
            "priceTarget": Optional[float],
            "anomalyAlert": bool
        }
    }


class AnomalyHistorySchema:
    """Anomaly history collection schema"""
    collection_name = "anomaly_history"
    
    schema = {
        "ticker": str,
        "date": datetime,
        "price": float,
        "anomalyScore": float,
        "detectedAt": datetime,
        "userNotified": bool
    }


class SearchHistorySchema:
    """Search history collection schema"""
    collection_name = "search_history"
    
    schema = {
        "userId": str,
        "ticker": str,
        "searchedAt": datetime,
        "frequency": int
    }


class AnalysisResultsSchema:
    """Analysis results collection schema (cache)"""
    collection_name = "analysis_results"
    
    schema = {
        "ticker": str,
        "analysisDate": datetime,
        "result": dict,
        "expiresAt": datetime,  # TTL index
        "contamination": float
    }


# Initialize indexes
INDEXES = {
    WatchlistSchema.collection_name: [
        [("userId", 1), ("ticker", 1)],
        [("ticker", 1)]
    ],
    AnomalyHistorySchema.collection_name: [
        [("ticker", 1), ("date", -1)],
        [("date", -1)]
    ],
    SearchHistorySchema.collection_name: [
        [("userId", 1), ("ticker", 1)],
        [("ticker", 1)]
    ],
    AnalysisResultsSchema.collection_name: [
        [("ticker", 1), ("analysisDate", -1)],
        [("expiresAt", 1, {"expireAfterSeconds": 0})]  # TTL index
    ]
}
