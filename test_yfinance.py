#!/usr/bin/env python
"""Test yfinance connectivity"""

import yfinance as yf
from datetime import datetime, timedelta

print("=" * 70)
print("TESTING YFINANCE CONNECTIVITY")
print("=" * 70)

print("\nTest 1: period=1d")
data = yf.download('AAPL', progress=False, period='1d')
print(f"  Shape: {data.shape}, Empty: {data.empty}")

print("\nTest 2: period=5d")
data = yf.download('AAPL', progress=False, period='5d')
print(f"  Shape: {data.shape}, Empty: {data.empty}")
if not data.empty:
    print(f"  Last price: ${data.iloc[-1]['Close']:.2f}")

print("\nTest 3: period=1mo")
data = yf.download('AAPL', progress=False, period='1mo')
print(f"  Shape: {data.shape}, Empty: {data.empty}")
if not data.empty:
    print(f"  Last price: ${data.iloc[-1]['Close']:.2f}")

print("\nTest 4: Custom date range (last 30 days)")
end = datetime.now()
start = end - timedelta(days=30)
data = yf.download('AAPL', start=start.date(), end=end.date(), progress=False)
print(f"  Shape: {data.shape}, Empty: {data.empty}")
if not data.empty:
    print(f"  Last price: ${data.iloc[-1]['Close']:.2f}")
    print(f"  Date range: {data.index[0]} to {data.index[-1]}")

print("\nTest 5: Try with Ticker object")
ticker = yf.Ticker("AAPL")
hist = ticker.history(period="1mo")
print(f"  Shape: {hist.shape}, Empty: {hist.empty}")
if not hist.empty:
    print(f"  Last price: ${hist.iloc[-1]['Close']:.2f}")

print("\n" + "=" * 70)
