#!/usr/bin/env python
"""Test script for backend API endpoints"""

import requests
import json
import time
import sys

def test_endpoints():
    """Test all backend API endpoints"""
    print('=' * 70)
    print('TESTING BACKEND API ENDPOINTS')
    print('=' * 70)
    
    base_url = 'http://localhost:8000/api'
    
    # Test 1: Health Check
    print('\n1. Testing /api/health endpoint...')
    try:
        resp = requests.get(f'{base_url}/health', timeout=5)
        print(f'   Status: {resp.status_code}')
        if resp.status_code == 200:
            print(f'   Response: {json.dumps(resp.json(), indent=2)}')
        else:
            print(f'   ERROR: {resp.text[:200]}')
    except Exception as e:
        print(f'   ERROR: {str(e)}')
        return False
    
    # Test 2: Search endpoint
    print('\n2. Testing /api/stocks/search endpoint (searching "apple")...')
    try:
        resp = requests.get(
            f'{base_url}/stocks/search',
            params={'q': 'apple', 'limit': 5},
            timeout=10
        )
        print(f'   Status: {resp.status_code}')
        if resp.status_code == 200:
            data = resp.json()
            print(f'   Total results: {data.get("total", 0)}')
            for result in data.get('results', [])[:2]:
                print(f'     - {result.get("ticker")}: {result.get("name")}')
        else:
            print(f'   ERROR Response: {resp.text[:200]}')
    except Exception as e:
        print(f'   ERROR: {str(e)}')
    
    # Test 3: Latest price for AAPL
    print('\n3. Testing /api/stocks/AAPL/latest endpoint...')
    try:
        resp = requests.get(f'{base_url}/stocks/AAPL/latest', timeout=15)
        print(f'   Status: {resp.status_code}')
        if resp.status_code == 200:
            data = resp.json()
            print(f'   Ticker: {data.get("ticker")}')
            print(f'   Price: ${data.get("price")}')
            print(f'   Change: {data.get("change")}')
            print(f'   Volume: {data.get("volume")}')
        else:
            print(f'   ERROR Response: {resp.text[:200]}')
    except Exception as e:
        print(f'   ERROR: {str(e)}')
    
    # Test 4: Analyze AAPL
    print('\n4. Testing /api/stocks/AAPL/analyze endpoint (30 days)...')
    try:
        resp = requests.get(
            f'{base_url}/stocks/AAPL/analyze',
            params={'days_back': 30},
            timeout=60
        )
        print(f'   Status: {resp.status_code}')
        if resp.status_code == 200:
            data = resp.json()
            print(f'   Ticker: {data.get("ticker")}')
            print(f'   Current Price: ${data.get("current_price")}')
            stats = data.get('statistics', {})
            print(f'   Data points: {stats.get("total_points", 0)}')
            print(f'   Anomalies detected: {stats.get("anomaly_count", 0)}')
            print(f'   Anomaly rate: {stats.get("anomaly_percentage", 0):.2f}%')
            print(f'   Response data keys: {list(data.keys())}')
        else:
            print(f'   ERROR Response: {resp.text[:500]}')
    except Exception as e:
        print(f'   ERROR: {str(e)}')
        import traceback
        traceback.print_exc()
    
    # Test 5: Test other tickers
    print('\n5. Testing other ticker symbols (NVDA, TSLA, MSFT, AMZN)...')
    tickers = ['NVDA', 'TSLA', 'MSFT', 'AMZN']
    for ticker in tickers:
        try:
            resp = requests.get(
                f'{base_url}/stocks/{ticker}/latest',
                timeout=15
            )
            if resp.status_code == 200:
                data = resp.json()
                print(f'   ✓ {ticker}: ${data.get("price")} (Change: {data.get("change")})')
            else:
                print(f'   ✗ {ticker}: Status {resp.status_code}')
        except Exception as e:
            print(f'   ✗ {ticker}: {str(e)}')
    
    print('\n' + '=' * 70)
    print('TEST COMPLETE')
    print('=' * 70)

if __name__ == '__main__':
    try:
        test_endpoints()
    except Exception as e:
        print(f'Fatal error: {str(e)}')
        import traceback
        traceback.print_exc()
        sys.exit(1)
