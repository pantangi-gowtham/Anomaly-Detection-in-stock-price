/**
 * Enhanced React Hooks for Stock API with live refresh
 * 
 * Provides reusable hooks for fetching and managing stock data with auto-refresh
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { stockApi } from '../api/stockApi';
import { ERROR_MESSAGES } from '../api/config';

/**
 * Hook for auto-refreshing stock analysis data
 * 
 * @param {string} ticker - Stock ticker symbol
 * @param {number} daysBack - Days of historical data
 * @param {number} refreshInterval - Refresh interval in milliseconds (0 = no auto-refresh)
 * @returns {Object} - { data, loading, error, retry, isConnected }
 */
export const useStockAnalysisWithRefresh = (ticker, daysBack = 365, refreshInterval = 30000) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isConnected, setIsConnected] = useState(true);
  const refreshTimeoutRef = useRef(null);

  const fetchData = useCallback(async () => {
    if (!ticker) {
      setData(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await stockApi.analyzeStock(ticker, {
        daysBack,
        contamination: 0.03,
      });
      setData(result);
      setIsConnected(true);
    } catch (err) {
      setError(err.message || ERROR_MESSAGES.ANALYSIS_FAILED);
      setData(null);
      setIsConnected(false);
    } finally {
      setLoading(false);
    }
  }, [ticker, daysBack]);

  // Initial fetch
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Auto-refresh interval
  useEffect(() => {
    if (refreshInterval > 0 && ticker) {
      // Clear any existing timeout
      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current);
      }

      // Set new refresh interval
      refreshTimeoutRef.current = setInterval(() => {
        fetchData();
      }, refreshInterval);

      // Cleanup on unmount or dependency change
      return () => {
        if (refreshTimeoutRef.current) {
          clearInterval(refreshTimeoutRef.current);
        }
      };
    }
  }, [fetchData, refreshInterval, ticker]);

  return { data, loading, error, retry: fetchData, isConnected };
};

/**
 * Hook for auto-refreshing latest stock price
 * 
 * @param {string} ticker - Stock ticker symbol
 * @param {number} refreshInterval - Refresh interval in milliseconds (0 = no auto-refresh)
 * @returns {Object} - { price, loading, error, retry, isConnected }
 */
export const useStockPriceWithRefresh = (ticker, refreshInterval = 30000) => {
  const [price, setPrice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isConnected, setIsConnected] = useState(true);
  const refreshTimeoutRef = useRef(null);

  const fetchPrice = useCallback(async () => {
    if (!ticker) {
      setPrice(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await stockApi.getLatestPrice(ticker);
      setPrice(result);
      setIsConnected(true);
    } catch (err) {
      setError(err.message || ERROR_MESSAGES.BACKEND_ERROR);
      setPrice(null);
      setIsConnected(false);
    } finally {
      setLoading(false);
    }
  }, [ticker]);

  // Initial fetch
  useEffect(() => {
    fetchPrice();
  }, [fetchPrice]);

  // Auto-refresh interval
  useEffect(() => {
    if (refreshInterval > 0 && ticker) {
      // Clear any existing timeout
      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current);
      }

      // Set new refresh interval
      refreshTimeoutRef.current = setInterval(() => {
        fetchPrice();
      }, refreshInterval);

      // Cleanup on unmount or dependency change
      return () => {
        if (refreshTimeoutRef.current) {
          clearInterval(refreshTimeoutRef.current);
        }
      };
    }
  }, [fetchPrice, refreshInterval, ticker]);

  return { price, loading, error, retry: fetchPrice, isConnected };
};

/**
 * Hook for searching stocks
 * 
 * @returns {Object} - { search, results, loading, error }
 */
export const useStockSearch = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const search = useCallback(async (query, limit = 5) => {
    if (!query || query.trim().length === 0) {
      setResults([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await stockApi.searchStocks(query, limit);
      setResults(response.results || []);
    } catch (err) {
      setError(err.message || ERROR_MESSAGES.BACKEND_ERROR);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return { search, results, loading, error };
};

/**
 * Hook for managing watchlist (local storage)
 * 
 * @returns {Object} - { watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist }
 */
export const useWatchlist = () => {
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem('stockWatchlist');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const addToWatchlist = useCallback((ticker, name) => {
    setWatchlist((prev) => {
      if (prev.some((item) => item.ticker === ticker)) {
        return prev;
      }
      const updated = [...prev, { ticker: ticker.toUpperCase(), name, addedAt: new Date().toISOString() }];
      localStorage.setItem('stockWatchlist', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const removeFromWatchlist = useCallback((ticker) => {
    setWatchlist((prev) => {
      const updated = prev.filter((item) => item.ticker !== ticker.toUpperCase());
      localStorage.setItem('stockWatchlist', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isInWatchlist = useCallback((ticker) => {
    return watchlist.some((item) => item.ticker === ticker.toUpperCase());
  }, [watchlist]);

  return { watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist };
};

// For backward compatibility - export original hooks
export const useStockAnalysis = (ticker, daysBack = 365) => {
  return useStockAnalysisWithRefresh(ticker, daysBack, 0);
};

export const useStockPrice = (ticker) => {
  return useStockPriceWithRefresh(ticker, 0);
};
