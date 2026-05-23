# StockVision AI - Backend API

Production-grade FastAPI backend for AI-powered stock anomaly detection.

## Overview

This backend provides REST APIs for:
- Real-time stock data fetching (via Yahoo Finance)
- Machine learning-based anomaly detection (Isolation Forest)
- Stock analysis with technical indicators
- Caching and performance optimization

## Project Structure

```
backend/
├── app/
│   ├── routes/              # API endpoints
│   │   ├── stocks.py       # Stock analysis endpoints
│   │   └── health.py       # Health check
│   ├── services/            # Business logic layer
│   │   └── stock_service.py # Stock data fetching & processing
│   ├── ml/                  # Machine learning modules
│   │   ├── anomaly_detector.py  # Isolation Forest implementation
│   │   └── preprocessing.py     # Data preprocessing
│   ├── models/              # Pydantic request/response models
│   ├── database/            # MongoDB utilities
│   ├── utils/               # Helper utilities
│   ├── config.py            # Configuration management
│   └── main.py              # FastAPI application
├── requirements.txt         # Python dependencies
├── .env.example            # Environment variables template
└── .gitignore
```

## Setup Instructions

### 1. Prerequisites

- Python 3.9+
- MongoDB Atlas account (optional for basic usage)
- pip or conda

### 2. Installation

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 3. Configuration

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your configuration
# IMPORTANT: 
# - Set FRONTEND_URL to match your frontend URL
# - Configure MONGODB_URL if using MongoDB
# - Adjust anomaly detection parameters as needed
```

### 4. Run the Server

```bash
# Using uvicorn directly
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Or using the run script
python app/main.py
```

The API will be available at `http://localhost:8000`
- API Documentation: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`
- Health Check: `http://localhost:8000/health`

## API Endpoints

### Stock Analysis

#### Search Stocks
```
GET /api/stocks/search?q=AAPL&limit=5
```
Search for stocks by symbol or name.

**Response:**
```json
{
  "results": [
    {"ticker": "AAPL", "name": "Apple Inc."}
  ],
  "total": 1
}
```

#### Get Latest Price
```
GET /api/stocks/{ticker}/latest
```
Get the most recent price for a stock.

**Response:**
```json
{
  "ticker": "AAPL",
  "price": 214.56,
  "change": 4.82,
  "volume": 74000000,
  "timestamp": "2026-05-23T10:30:00"
}
```

#### Get Stock Data with Analysis
```
GET /api/stocks/{ticker}?days_back=365
```
Get historical data with anomaly detection.

#### Analyze Stock
```
GET /api/stocks/{ticker}/analyze?days_back=365&contamination=0.03
```
Perform detailed anomaly analysis on a stock.

**Response:**
```json
{
  "ticker": "AAPL",
  "period": {
    "start": "2025-05-23",
    "end": "2026-05-23",
    "total_days": 365
  },
  "current_price": 214.56,
  "price_range": {
    "high": 230.0,
    "low": 190.0
  },
  "statistics": {
    "total_points": 365,
    "anomaly_count": 12,
    "anomaly_percentage": 3.29,
    "volatility": 0.012345
  },
  "data": [
    {
      "date": "2025-05-23",
      "open": 210.0,
      "high": 215.0,
      "low": 209.0,
      "close": 214.56,
      "volume": 74000000,
      "anomaly": false,
      "anomaly_score": 0.123456
    }
  ]
}
```

### Health & Status

#### Health Check
```
GET /health
```
Check if the API is running.

## Environment Variables

See `.env.example` for all available configuration options:

- `ENVIRONMENT`: development or production
- `DEBUG`: Enable debug mode
- `API_PORT`: Server port (default: 8000)
- `FRONTEND_URL`: Frontend URL for CORS
- `MONGODB_URL`: MongoDB connection string
- `DEFAULT_LOOKBACK_DAYS`: Default historical data (default: 365)
- `ANOMALY_CONTAMINATION`: Expected anomaly ratio (default: 0.03)

## Machine Learning

### Anomaly Detection Algorithm

Uses **Isolation Forest** from scikit-learn:
- **Contamination**: Expected ratio of anomalies (0.01-0.2)
- **Features**: OHLCV (Open, High, Low, Close, Volume)
- **Trained on**: Historical stock price patterns
- **Output**: Anomaly flag + confidence score

### Data Preprocessing

1. **Cleaning**: Remove duplicates, handle missing values
2. **Validation**: Verify OHLCV relationships (High >= Low, etc.)
3. **Feature Engineering**:
   - Returns and price changes
   - Moving averages (20, 50 day)
   - Volatility measurements
   - Volume ratios

## Performance Optimization

- **In-Memory Caching**: Stock data cached for 1 hour
- **Async Operations**: FastAPI async support for scalability
- **Lazy Loading**: Data fetched on-demand
- **Efficient ML**: Pre-trained models for quick predictions

## Future Enhancements

- [ ] MongoDB integration for persistence
- [ ] User authentication (JWT)
- [ ] WebSocket support for real-time updates
- [ ] Advanced prediction models (LSTM, Prophet)
- [ ] Portfolio tracking
- [ ] Email/SMS alerts
- [ ] Rate limiting
- [ ] API key management

## Troubleshooting

### "No data found for ticker"
- Verify the ticker symbol is valid (e.g., 'AAPL' not 'aapl')
- Check internet connection
- Try a different date range

### CORS errors
- Verify `FRONTEND_URL` matches your frontend URL
- Check backend is running on the correct port

### Import errors
- Ensure all dependencies are installed: `pip install -r requirements.txt`
- Check Python version is 3.9+

## Development

### Running Tests
```bash
pytest
```

### Code Quality
```bash
# Format code
black app/

# Lint
pylint app/

# Type checking
mypy app/
```

## Deployment

### Production Checklist
- [ ] Set `ENVIRONMENT=production`
- [ ] Set `DEBUG=False`
- [ ] Configure `FRONTEND_URL` for production domain
- [ ] Set up MongoDB Atlas
- [ ] Use environment variables for secrets
- [ ] Configure HTTPS/SSL
- [ ] Set up monitoring and logging

### Deploy to Render

```bash
# Create render.yaml or configure via web dashboard
# Push to GitHub and connect repository
```

### Deploy to Railway

```bash
# Install Railway CLI
# railway init
# railway up
```

## Support

For issues, questions, or contributions, please reach out to the development team.

---

**Version**: 0.1.0  
**Last Updated**: May 23, 2026
