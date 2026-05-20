import numpy as np
import pandas as pd
from sklearn.ensemble import IsolationForest


def train_isolation_forest(data_frame: pd.DataFrame):
    """Train an Isolation Forest model on historical stock price features."""
    features = data_frame[['open', 'high', 'low', 'close', 'volume']].copy()
    model = IsolationForest(n_estimators=150, contamination=0.03, random_state=42)
    model.fit(features)
    return model


def detect_anomalies(model, data_frame: pd.DataFrame) -> pd.DataFrame:
    """Add an anomaly label to each row in the dataset."""
    features = data_frame[['open', 'high', 'low', 'close', 'volume']].copy()
    labels = model.predict(features)
    data_frame['anomaly'] = labels == -1
    return data_frame


if __name__ == '__main__':
    sample_data = pd.DataFrame({
        'open': [140, 145, 150, 139, 155],
        'high': [143, 149, 154, 142, 159],
        'low': [138, 143, 148, 137, 152],
        'close': [142, 148, 153, 138, 156],
        'volume': [11000, 12500, 13000, 21000, 14500]
    })

    model = train_isolation_forest(sample_data)
    result = detect_anomalies(model, sample_data)
    print(result)
