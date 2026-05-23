# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     CLIENT LAYER (Browser)                       │
│                                                                   │
│  React Components + Vite + Tailwind CSS                         │
│  ├─ Dashboard (Stock Analysis)                                  │
│  ├─ MachineLearning (Analytics)                                 │
│  ├─ Search (Real-time Stock Search)                             │
│  └─ Charts (Anomaly Visualization)                              │
│                                                                   │
│  Custom Hooks Layer                                              │
│  ├─ useStockAnalysis()                                          │
│  ├─ useStockPrice()                                             │
│  ├─ useStockSearch()                                            │
│  └─ useBackendHealth()                                          │
└─────────────────────────────────────────────────────────────────┘
                           ↓ HTTP/REST
                        CORS Enabled
┌─────────────────────────────────────────────────────────────────┐
│                 API LAYER (FastAPI Backend)                      │
│                                                                   │
│  Routes:                                                          │
│  ├─ GET /api/stocks/search         (Search stocks)              │
│  ├─ GET /api/stocks/{ticker}       (Get stock data)             │
│  ├─ GET /api/stocks/{ticker}/latest (Latest price)             │
│  ├─ GET /api/stocks/{ticker}/analyze (Analyze anomalies)       │
│  └─ GET /health                     (Health check)              │
│                                                                   │
│  Request Validation & Response Formatting                        │
│  └─ Pydantic Models for type safety                             │
└─────────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────────┐
│              BUSINESS LOGIC LAYER (Services)                     │
│                                                                   │
│  StockDataService                                                │
│  ├─ fetch_stock_data()    (Yahoo Finance Integration)           │
│  ├─ get_latest_price()    (Real-time price)                     │
│  ├─ analyze_stock()       (Full analysis pipeline)              │
│  └─ search_stocks()       (Stock search)                        │
│                                                                   │
│  Features:                                                        │
│  ├─ In-memory caching (1 hour TTL)                              │
│  ├─ Error handling & logging                                    │
│  └─ Async operations ready                                      │
└─────────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────────┐
│           ML PROCESSING LAYER (scikit-learn)                     │
│                                                                   │
│  DataPreprocessor                                                │
│  ├─ clean_ohlcv_data()       (Data validation & cleaning)       │
│  ├─ engineer_features()      (Technical indicators)             │
│  ├─ normalize_features()     (Min-max scaling)                  │
│  └─ get_date_range()         (Date handling)                    │
│                                                                   │
│  AnomalyDetector                                                 │
│  ├─ train()                  (Isolation Forest training)        │
│  ├─ predict()                (Anomaly detection)                │
│  ├─ detect()                 (Train + predict in one call)      │
│  └─ calculate_statistics()   (Anomaly metrics)                  │
│                                                                   │
│  Isolation Forest Model                                          │
│  └─ n_estimators=150, contamination=0.03                        │
└─────────────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────────────┐
│              DATA LAYER (External Services)                      │
│                                                                   │
│  Yahoo Finance (yfinance)                                        │
│  └─ Real-time stock data (OHLCV)                                │
│                                                                   │
│  MongoDB Atlas (Optional - Future)                               │
│  └─ Watchlists, user data, analysis history                     │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow Example

### Stock Analysis Flow

```
User searches for "AAPL"
         ↓
Frontend: useStockSearch() hook
         ↓
API Call: GET /api/stocks/search?q=AAPL
         ↓
Backend: stocks_router.search_stocks()
         ↓
Service: StockDataService.search_stocks()
         ↓
Return: [{"ticker": "AAPL", "name": "Apple Inc."}]
         ↓
Frontend displays search results
         ↓
User clicks on "AAPL"
         ↓
Frontend: useStockAnalysis('AAPL') hook
         ↓
API Call: GET /api/stocks/AAPL/analyze?days_back=365
         ↓
Backend: stocks_router.analyze_stock()
         ↓
Service: StockDataService.analyze_stock()
    ├─ Fetch historical data from Yahoo Finance
    ├─ Clean data with DataPreprocessor
    ├─ Engineer features (moving averages, returns, etc.)
    ├─ Train AnomalyDetector on data
    └─ Predict anomalies
         ↓
ML: AnomalyDetector.detect()
    ├─ Train Isolation Forest model
    ├─ Get anomaly predictions
    ├─ Calculate scores
    └─ Aggregate statistics
         ↓
Return: {
  "ticker": "AAPL",
  "current_price": 214.56,
  "statistics": {
    "anomaly_count": 12,
    "anomaly_percentage": 3.29,
    "volatility": 0.012
  },
  "data": [365 data points with anomaly flags]
}
         ↓
Frontend: useStockAnalysis hook receives data
         ↓
React renders:
├─ Price card
├─ Anomaly statistics
├─ Interactive chart with anomaly markers
└─ Anomaly list
```

## Component Interaction

```
Dashboard Component
├─ SearchBar (triggers useStockSearch)
├─ StockCard (displays current stock)
│  ├─ Uses useStockPrice for latest price
│  └─ Shows anomaly status
├─ StockChart (visualizes data)
│  ├─ Uses useStockAnalysis for historical data
│  ├─ Marks anomalies on chart
│  └─ Shows moving averages
├─ AnomalyGraph (detailed anomaly view)
│  └─ Uses useStockAnalysis data
└─ AnalyticsCard (stats display)
   └─ Calculates from useStockAnalysis data

MachineLearning Page
├─ Shows model info
├─ Displays metrics
└─ Uses useStockAnalysis for current analysis
```

## State Management

### Frontend (No Redux needed)

```
Component Level:
- useState for local UI state
- useStockAnalysis hook manages data + loading + error
- useStockSearch hook manages search state
- useBackendHealth hook manages connection state

Global considerations:
- Could use React Context for theme (already exists)
- Could use Context for user preferences
- Hooks make component composition clean
```

### Backend

```
Service Level:
- In-memory cache dictionary
- Stateless route handlers
- Async operations

Database Layer (Future):
- MongoDB for persistence
- TTL indexes for cache expiration
```

## Performance Optimizations

### Frontend
```
- Code splitting with Vite
- Lazy loading of components
- Memoization of computations
- Efficient re-renders
- Local caching with hooks
```

### Backend
```
- In-memory cache (1 hour TTL)
- Efficient data structures
- Async processing
- Minimal data transfer
- Optimized ML algorithms
```

### Network
```
- Gzip compression
- JSON serialization
- Batch operations (future)
- WebSocket support (future)
```

## Scalability Path

### Phase 1: Current (MVP)
- In-memory cache
- Single backend instance
- Yahoo Finance API

### Phase 2: Production (3-6 months)
- Redis cache
- Load balancing
- Multiple backend instances
- MongoDB persistence
- Authentication

### Phase 3: Advanced (6-12 months)
- WebSocket real-time updates
- Distributed caching
- Advanced ML models (LSTM)
- Notification system
- Portfolio tracking

### Phase 4: Enterprise (12+ months)
- Microservices architecture
- Kubernetes deployment
- Event streaming
- Machine learning model serving (MLflow)
- Real-time analytics dashboard

## Error Handling Flow

```
User Action
    ↓
Frontend Hook
    ├─ Try API call
    ├─ Catch error
    └─ Set error state
         ↓
Component receives error
    ├─ Display error message
    ├─ Show retry button
    └─ Log for debugging
         ↓
Backend API
    ├─ Validate input
    ├─ Try business logic
    ├─ Catch exceptions
    └─ Return error response
         ↓
Error Response
    ├─ HTTP status code
    ├─ Error message
    └─ Timestamp
         ↓
Frontend logs & notifies user
```

## Security Architecture

```
Frontend:
├─ Input validation (client-side)
├─ XSS prevention
└─ HTTPS (production)

Backend:
├─ CORS configuration
├─ Input validation (Pydantic)
├─ Error message sanitization
├─ Logging (no sensitive data)
├─ Rate limiting (future)
└─ JWT auth (future)

Database:
├─ MongoDB username/password
├─ Connection string in .env
├─ Network security
└─ Encrypted connections
```

## Monitoring & Logging

### Backend Logging
```
- Request/response logging
- Error logging with stack traces
- ML model training logs
- Performance metrics
- Health check logs
```

### Frontend Logging
```
- Error tracking
- Performance monitoring
- User action logging
- API call logging
```

### Production Monitoring (Future)
```
- Sentry for error tracking
- DataDog for metrics
- CloudWatch for logs
- Prometheus for monitoring
```

---

This architecture provides:
- **Scalability**: Easy to add more features and instances
- **Maintainability**: Clear separation of concerns
- **Testability**: Isolated components and services
- **Performance**: Efficient caching and processing
- **Reliability**: Comprehensive error handling
- **Security**: Multiple layers of protection
