/**
 * Stock API Service
 * 
 * Centralized service for all backend API calls.
 * Handles request/response management, error handling, and caching.
 */

import axios from 'axios';

// Determine API base URL based on environment
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

/**
 * Create axios instance with default config
 */
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

/**
 * Response interceptor for error handling
 */
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Log error for debugging
    console.error('API Error:', {
      status: error.response?.status,
      message: error.response?.data?.detail || error.message,
      url: error.config?.url,
    });

    return Promise.reject(error);
  }
);

/**
 * Stock API Service
 */
export const stockApi = {
  /**
   * Search for stocks
   * @param {string} query - Search query (symbol or name)
   * @param {number} limit - Max results (default: 5)
   * @returns {Promise}
   */
  searchStocks: async (query, limit = 5) => {
    try {
      const response = await apiClient.get('/stocks/search', {
        params: { q: query, limit },
      });
      return response.data;
    } catch (error) {
      throw new Error(`Search failed: ${error.response?.data?.detail || error.message}`);
    }
  },

  /**
   * Get latest price for a stock
   * @param {string} ticker - Stock ticker symbol
   * @returns {Promise}
   */
  getLatestPrice: async (ticker) => {
    try {
      const response = await apiClient.get(`/stocks/${ticker}/latest`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch price for ${ticker}`);
    }
  },

  /**
   * Get stock data with analysis
   * @param {string} ticker - Stock ticker symbol
   * @param {number} daysBack - Days of historical data (default: 365)
   * @returns {Promise}
   */
  getStockData: async (ticker, daysBack = 365) => {
    try {
      const response = await apiClient.get(`/stocks/${ticker}`, {
        params: { days_back: daysBack },
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch data for ${ticker}`);
    }
  },

  /**
   * Analyze stock for anomalies
   * @param {string} ticker - Stock ticker symbol
   * @param {Object} options - Analysis options
   * @returns {Promise}
   */
  analyzeStock: async (ticker, options = {}) => {
    try {
      const {
        startDate = null,
        endDate = null,
        daysBack = 365,
        contamination = 0.03,
      } = options;

      const response = await apiClient.get(`/stocks/${ticker}/analyze`, {
        params: {
          start_date: startDate,
          end_date: endDate,
          days_back: daysBack,
          contamination,
        },
      });
      return response.data;
    } catch (error) {
      throw new Error(
        `Analysis failed for ${ticker}: ${error.response?.data?.detail || error.message}`
      );
    }
  },

  /**
   * Health check
   * @returns {Promise}
   */
  healthCheck: async () => {
    try {
      const response = await apiClient.get('/health');
      return response.data;
    } catch (error) {
      throw new Error('Backend is not available');
    }
  },
};

export default stockApi;
