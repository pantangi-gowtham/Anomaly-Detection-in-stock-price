import { useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AnalyticsCard from '../components/AnalyticsCard';
import SearchBar from '../components/SearchBar';
import StockCard from '../components/StockCard';
import StockChart from '../components/StockChart';
import AnomalyGraph from '../components/AnomalyGraph';
import Loader from '../components/Loader';
import { useStockAnalysisWithRefresh, useStockPriceWithRefresh, useStockSearch, useWatchlist } from '../hooks';

const DEFAULT_TICKER = 'AAPL';
const DEFAULT_SEARCH_LIST = [
  { ticker: 'AAPL', name: 'Apple Inc.' },
  { ticker: 'MSFT', name: 'Microsoft Corporation' },
  { ticker: 'TSLA', name: 'Tesla Inc.' },
  { ticker: 'NVDA', name: 'NVIDIA Corporation' },
  { ticker: 'AMZN', name: 'Amazon.com Inc.' },
];

const LIVE_REFRESH_INTERVAL = 30000; // 30 seconds

const Dashboard = () => {
  const [query, setQuery] = useState('');
  const [selectedTicker, setSelectedTicker] = useState(DEFAULT_TICKER);
  const [selectedName, setSelectedName] = useState('Apple Inc.');
  const [showWatchlist, setShowWatchlist] = useState(false);
  const [lastRefreshTime, setLastRefreshTime] = useState(new Date());

  // Use enhanced hooks with live refresh
  const {
    search,
    results,
    loading: searchLoading,
    error: searchError,
  } = useStockSearch();

  const {
    price,
    loading: priceLoading,
    error: priceError,
    isConnected: isPriceConnected,
    retry: retryPrice,
  } = useStockPriceWithRefresh(selectedTicker, LIVE_REFRESH_INTERVAL);

  const {
    data: analysisData,
    loading: analysisLoading,
    error: analysisError,
    isConnected: isAnalysisConnected,
    retry: retryAnalysis,
  } = useStockAnalysisWithRefresh(selectedTicker, 180, LIVE_REFRESH_INTERVAL);

  const { watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();

  // Update refresh time when data changes
  useEffect(() => {
    if (price || analysisData) {
      setLastRefreshTime(new Date());
    }
  }, [price, analysisData]);

  const stockOptions = results.length > 0 ? results : DEFAULT_SEARCH_LIST;
  const isConnected = isPriceConnected && isAnalysisConnected;
  const isLoading = searchLoading || priceLoading || analysisLoading;
  const hasError = searchError || priceError || analysisError;

  const analyticsCards = useMemo(
    () => [
      { title: 'Selected Stock', value: selectedTicker },
      {
        title: 'Latest Price',
        value: price?.price != null ? `$${price.price.toFixed(2)}` : 'Loading',
      },
      {
        title: 'Anomaly Count',
        value: analysisData ? analysisData.statistics.anomaly_count.toString() : '—',
      },
      {
        title: 'Anomaly Rate',
        value: analysisData ? `${analysisData.statistics.anomaly_percentage.toFixed(2)}%` : '—',
      },
    ],
    [selectedTicker, price, analysisData]
  );

  const selectedCompany = useMemo(
    () => ({
      symbol: selectedTicker,
      name: selectedName,
      price: price?.price,
      change:
        price?.change != null ? `${price.change >= 0 ? '+' : ''}${price.change.toFixed(2)}` : 'N/A',
      volume: price?.volume ? (price.volume / 1_000_000).toFixed(2) + 'M' : 'N/A',
      marketCap: analysisData
        ? `$${analysisData.price_range.low.toFixed(2)} - $${analysisData.price_range.high.toFixed(2)}`
        : 'N/A',
      anomaly: analysisData?.statistics?.anomaly_count > 0,
    }),
    [selectedTicker, selectedName, price, analysisData]
  );

  const handleSearch = async (searchQuery) => {
    setQuery(searchQuery);
    if (!searchQuery?.trim()) return;
    await search(searchQuery.trim(), 6);
  };

  const handleSelectTicker = (ticker, name) => {
    setSelectedTicker(ticker);
    setSelectedName(name || ticker);
    setShowWatchlist(false);
  };

  const handleToggleWatchlist = (ticker, name) => {
    if (isInWatchlist(ticker)) {
      removeFromWatchlist(ticker);
    } else {
      addToWatchlist(ticker, name);
    }
  };

  const handleManualRefresh = () => {
    retryPrice();
    retryAnalysis();
    setLastRefreshTime(new Date());
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid gap-8 xl:grid-cols-[1.7fr_0.8fr]"
        >
          <div className="space-y-8">
            {/* Header */}
            <div className="relative overflow-hidden rounded-[32px] border border-slate-800 bg-slate-900/70 p-8 backdrop-blur-xl">
              <div className="absolute right-0 top-0 h-52 w-52 rounded-full bg-sky-500/20 blur-3xl" />
              <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-purple-500/20 blur-3xl" />

              <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="mb-2 text-sm uppercase tracking-[0.4em] text-sky-400">AI Stock Dashboard</p>
                  <h1 className="max-w-2xl text-4xl font-bold leading-tight">
                    Real-Time Stock Analytics &
                    <span className="bg-gradient-to-r from-sky-400 to-purple-400 bg-clip-text text-transparent">
                      {' '}
                      Anomaly Detection
                    </span>
                  </h1>
                  <p className="mt-4 max-w-xl text-slate-400 text-sm">
                    Live market data updates every 30 seconds with AI-powered anomaly detection.
                    {isConnected ? (
                      <span className="ml-2 inline-flex items-center gap-1 text-emerald-400">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" /> Connected
                      </span>
                    ) : (
                      <span className="ml-2 inline-flex items-center gap-1 text-red-400">
                        <span className="h-2 w-2 rounded-full bg-red-400 animate-pulse" /> Reconnecting...
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex gap-2 flex-wrap">
                  <button 
                    onClick={handleManualRefresh}
                    className="rounded-2xl bg-sky-500 px-5 py-3 text-sm font-medium transition hover:bg-sky-400 active:scale-95"
                  >
                    🔄 Refresh
                  </button>
                  <button className="rounded-2xl border border-slate-700 bg-slate-800/70 px-5 py-3 text-sm font-medium transition hover:bg-slate-700">
                    📊 Export
                  </button>
                </div>
              </div>

              {/* Last updated indicator */}
              <div className="mt-4 text-xs text-slate-500">
                Last updated: {lastRefreshTime.toLocaleTimeString()} • Auto-refresh in 30 seconds
              </div>
            </div>

            {/* Analytics Cards */}
            <div className="grid gap-6 md:grid-cols-4">
              {analyticsCards.map((card) => (
                <motion.div
                  whileHover={{ y: -4 }}
                  key={card.title}
                  className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg backdrop-blur"
                >
                  <AnalyticsCard title={card.title} value={card.value} />
                </motion.div>
              ))}
            </div>

            {/* Stock Details */}
            <div className="rounded-[30px] border border-slate-800 bg-slate-900/80 p-6">
              <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Selected stock</p>
                  <h2 className="text-2xl font-semibold text-white">{selectedName}</h2>
                  <p className="text-sm text-slate-400">Ticker: {selectedTicker}</p>
                </div>
                <div className="rounded-2xl bg-slate-950/80 px-4 py-3 text-sm text-slate-300">
                  {price?.timestamp ? `Updated ${new Date(price.timestamp).toLocaleString()}` : 'Waiting for data...'}
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="space-y-4">
                  <StockCard company={selectedCompany} />
                  <button
                    onClick={() => handleToggleWatchlist(selectedTicker, selectedName)}
                    className={`w-full rounded-2xl px-4 py-3 text-sm font-medium transition ${
                      isInWatchlist(selectedTicker)
                        ? 'bg-purple-500/20 border border-purple-400 text-purple-300 hover:bg-purple-500/30'
                        : 'bg-slate-800/70 border border-slate-700 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {isInWatchlist(selectedTicker) ? '⭐ In Watchlist' : '☆ Add to Watchlist'}
                  </button>
                </div>
                <div className="space-y-4">
                  {isLoading ? (
                    <Loader />
                  ) : hasError ? (
                    <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-6 text-sm text-red-200">
                      <p className="font-semibold">⚠️ Unable to load stock data</p>
                      <p className="mt-2 text-xs">{searchError || priceError || analysisError}</p>
                      <button
                        onClick={handleManualRefresh}
                        className="mt-4 rounded-lg bg-red-500/20 px-3 py-2 text-xs font-medium hover:bg-red-500/30"
                      >
                        Retry
                      </button>
                    </div>
                  ) : (
                    <div className="grid gap-4">
                      <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
                        <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Price range</p>
                        <p className="mt-2 text-3xl font-semibold text-white">
                          ${analysisData?.price_range.low.toFixed(2) || '0.00'} - ${analysisData?.price_range.high.toFixed(2) || '0.00'}
                        </p>
                        <p className="mt-3 text-sm text-slate-400">Analyzed over {analysisData?.period.total_days || 0} trading days</p>
                      </div>
                      <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
                        <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Anomaly summary</p>
                        <p className="mt-2 text-3xl font-semibold text-white">{analysisData?.statistics.anomaly_count ?? 0}</p>
                        <p className="mt-3 text-sm text-slate-400">
                          Anomaly percentage: <span className="font-semibold text-red-300">{analysisData?.statistics.anomaly_percentage?.toFixed(2) ?? '0.00'}%</span>
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="grid gap-6 lg:grid-cols-2">
              <StockChart data={analysisData?.data || []} symbol={selectedTicker} />
              <AnomalyGraph data={analysisData?.data || []} symbol={selectedTicker} />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
              <SearchBar
                query={query}
                onQueryChange={setQuery}
                onSearch={handleSearch}
                loading={searchLoading}
              />
            </motion.div>

            {/* Search Results */}
            {!showWatchlist ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-[30px] border border-slate-800 bg-slate-900/80 p-6">
                <h2 className="text-xl font-semibold text-white">Search results</h2>
                <p className="mt-2 text-sm text-slate-400">Click a ticker to load live analysis.</p>

                <div className="mt-4 grid gap-4 max-h-96 overflow-y-auto">
                  {stockOptions.map((stock) => (
                    <button
                      key={stock.ticker}
                      type="button"
                      onClick={() => handleSelectTicker(stock.ticker, stock.name)}
                      className={`w-full rounded-3xl border px-4 py-4 text-left transition ${stock.ticker === selectedTicker ? 'border-sky-400 bg-slate-950/90' : 'border-slate-800 bg-slate-900/80 hover:border-slate-600 hover:bg-slate-950/80'}`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-white">{stock.ticker}</p>
                          <p className="text-xs text-slate-400">{stock.name}</p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleWatchlist(stock.ticker, stock.name);
                          }}
                          className="text-lg"
                        >
                          {isInWatchlist(stock.ticker) ? '⭐' : '☆'}
                        </button>
                      </div>
                    </button>
                  ))}
                </div>

                {watchlist.length > 0 && (
                  <button
                    onClick={() => setShowWatchlist(true)}
                    className="mt-4 w-full rounded-2xl bg-purple-500/20 border border-purple-400 px-4 py-2 text-sm font-medium text-purple-300 hover:bg-purple-500/30 transition"
                  >
                    📋 View Watchlist ({watchlist.length})
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-[30px] border border-slate-800 bg-slate-900/80 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-white">Watchlist</h2>
                  <button
                    onClick={() => setShowWatchlist(false)}
                    className="text-sm text-slate-400 hover:text-slate-200"
                  >
                    Back
                  </button>
                </div>

                <div className="grid gap-4 max-h-96 overflow-y-auto">
                  {watchlist.length > 0 ? (
                    watchlist.map((item) => (
                      <button
                        key={item.ticker}
                        type="button"
                        onClick={() => handleSelectTicker(item.ticker, item.name)}
                        className={`w-full rounded-3xl border px-4 py-4 text-left transition ${item.ticker === selectedTicker ? 'border-sky-400 bg-slate-950/90' : 'border-slate-800 bg-slate-900/80 hover:border-slate-600 hover:bg-slate-950/80'}`}
                      >
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-white">{item.ticker}</p>
                            <p className="text-xs text-slate-400">{item.name}</p>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              removeFromWatchlist(item.ticker);
                            }}
                            className="text-lg hover:text-red-400"
                          >
                            ✕
                          </button>
                        </div>
                      </button>
                    ))
                  ) : (
                    <p className="text-center text-slate-400 py-8">No items in watchlist</p>
                  )}
                </div>
              </motion.div>
            )}

            {/* AI Insights */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-[30px] border border-slate-800 bg-slate-900/80 p-6">
              <h2 className="text-xl font-semibold">AI Market Insights</h2>
              <div className="mt-6 space-y-4 text-sm">
                <div className="rounded-2xl bg-slate-950/70 p-5">
                  <p className="font-medium text-sky-400">⚡ Live Updates</p>
                  <p className="mt-2 text-slate-400">Data refreshes automatically every 30 seconds</p>
                </div>
                <div className="rounded-2xl bg-slate-950/70 p-5">
                  <p className="font-medium text-purple-400">🎯 Anomaly Detection</p>
                  <p className="mt-2 text-slate-400">ML model identifies unusual price movements</p>
                </div>
                <div className="rounded-2xl bg-slate-950/70 p-5">
                  <p className="font-medium text-emerald-400">📊 Production Ready</p>
                  <p className="mt-2 text-slate-400">FastAPI backend with real market analysis</p>
                </div>
              </div>
            </motion.div>

            {/* Connection Status */}
            <div className={`rounded-2xl border p-4 text-sm ${isConnected ? 'border-emerald-500/30 bg-emerald-500/10' : 'border-red-500/30 bg-red-500/10'}`}>
              <p className={`font-semibold ${isConnected ? 'text-emerald-300' : 'text-red-300'}`}>
                {isConnected ? '✓ Backend Connected' : '✗ Connection Issues'}
              </p>
              <p className="mt-1 text-xs text-slate-300">
                {isConnected ? 'All systems operational' : 'Check your network connection'}
              </p>
            </div>
          </aside>
        </motion.section>
      </div>
    </main>
  );
};

export default Dashboard;
