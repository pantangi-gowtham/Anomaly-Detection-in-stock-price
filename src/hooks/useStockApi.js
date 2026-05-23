/**
 * Custom React Hooks for Stock API
 * 
 * Provides reusable hooks for fetching and managing stock data
 */

import { useState, useEffect, useCallback } from 'react';
import { stockApi } from '../api/stockApi';
import { ERROR_MESSAGES } from '../api/config';

/**
 * Hook for fetching stock analysis data
 * 
 * @param {string} ticker - Stock ticker symbol
 * @param {number} daysBack - Days of historical data
 * @returns {Object} - { data, loading, error, retry }
 */
export const useStockAnalysis = (ticker, daysBack = 365) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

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
    } catch (err) {
      setError(err.message || ERROR_MESSAGES.ANALYSIS_FAILED);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [ticker, daysBack]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, retry: fetchData };
};

/**
 * Hook for fetching latest stock price
 * 
 * @param {string} ticker - Stock ticker symbol
 * @returns {Object} - { price, loading, error, retry }
 */
export const useStockPrice = (ticker) => {
  const [price, setPrice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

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
    } catch (err) {
      setError(err.message || ERROR_MESSAGES.BACKEND_ERROR);
      setPrice(null);
    } finally {
      setLoading(false);
    }
  }, [ticker]);

  useEffect(() => {
    fetchPrice();
  }, [fetchPrice]);

  return { price, loading, error, retry: fetchPrice };
};

/**
 * Hook for fetching latest prices for a list of featured tickers
 *
 * @param {string[]} tickers - Stock ticker symbols
 * @returns {Object} - { prices, loading, error, retry }
 */
export const useFeaturedPrices = (tickers = []) => {
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const tickersKey = Array.isArray(tickers) ? tickers.join(',') : '';

  const fetchPrices = useCallback(async () => {
    if (!tickers?.length) {
      setPrices([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const results = await Promise.all(
        tickers.map((ticker) => stockApi.getLatestPrice(ticker))
      );
      setPrices(results);
    } catch (err) {
      setError(err.message || ERROR_MESSAGES.BACKEND_ERROR);
      setPrices([]);
    } finally {
      setLoading(false);
    }
  }, [tickersKey, tickers]);

  useEffect(() => {
    fetchPrices();
  }, [fetchPrices]);

  return { prices, loading, error, retry: fetchPrices };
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
      const result = await stockApi.searchStocks(query, limit);
      setResults(result.results || []);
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
 * Hook for checking backend health
 * 
 * @returns {Object} - { healthy, loading, error }
 */
export const useBackendHealth = () => {
  const [healthy, setHealthy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        await stockApi.healthCheck();
        setHealthy(true);
        setError(null);
      } catch (err) {
        setHealthy(false);
        setError(ERROR_MESSAGES.BACKEND_ERROR);
      } finally {
        setLoading(false);
      }
    };

    checkHealth();
  }, []);

  return { healthy, loading, error };
};

/**
 * Hook for managing async operations with loading and error states
 * 
 * @param {Function} asyncFunction - Async function to execute
 * @param {boolean} immediate - Whether to execute immediately
 * @returns {Object} - { execute, data, loading, error }
 */
export const useAsync = (asyncFunction, immediate = false) => {
  const [status, setStatus] = useState('idle');
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const execute = useCallback(async (...args) => {
    setStatus('pending');
    setData(null);
    setError(null);

    try {
      const response = await asyncFunction(...args);
      setData(response);
      setStatus('success');
      return response;
    } catch (err) {
      setError(err);
      setStatus('error');
      throw err;
    }
  }, [asyncFunction]);

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [execute, immediate]);

  return {
    execute,
    data,
    loading: status === 'pending',
    error,
    status,
  };
};
