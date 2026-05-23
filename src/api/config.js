/**
 * API Configuration
 * 
 * Environment-specific configuration for API endpoints
 */

export const API_CONFIG = {
  development: {
    baseURL: 'http://localhost:8000/api',
    timeout: 10000,
  },
  production: {
    baseURL: import.meta.env.VITE_API_URL || 'https://api.stockvision.ai',
    timeout: 15000,
  },
};

// Get current environment config
const env = import.meta.env.MODE || 'development';
export const currentConfig = API_CONFIG[env] || API_CONFIG.development;

/**
 * API endpoint paths
 */
export const API_ENDPOINTS = {
  HEALTH: '/health',
  SEARCH: '/stocks/search',
  STOCK_DATA: (ticker) => `/stocks/${ticker}`,
  STOCK_LATEST: (ticker) => `/stocks/${ticker}/latest`,
  STOCK_ANALYZE: (ticker) => `/stocks/${ticker}/analyze`,
};

/**
 * Status codes
 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_ERROR: 500,
};

/**
 * Error messages
 */
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  TIMEOUT: 'Request timeout. Please try again.',
  INVALID_TICKER: 'Invalid stock ticker.',
  STOCK_NOT_FOUND: 'Stock not found.',
  ANALYSIS_FAILED: 'Analysis failed. Please try again.',
  BACKEND_ERROR: 'Backend error. Please try again later.',
};
