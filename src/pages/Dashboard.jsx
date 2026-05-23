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
      volume: price?.volume,
      marketCap: analysisData
        ? `$${analysisData.price_range.high.toFixed(0)} / $${analysisData.price_range.low.toFixed(0)}`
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

  const handleManualRefresh = () => {
    retryPrice();
    retryAnalysis();
  };

  const toggleWatchlist = (ticker) => {
    if (isInWatchlist(ticker)) {
      removeFromWatchlist(ticker);
    } else {
      addToWatchlist(ticker);
    }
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
                  <p className="mt-4 max-w-xl text-slate-400">
                    Search live market symbols, fetch real stock data from Yahoo Finance,
                    and analyze unusual price behavior with the backend anomaly detector.
                  </p>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={handleManualRefresh}
                    className="rounded-2xl bg-sky-500 px-5 py-3 text-sm font-medium transition hover:bg-sky-400 flex items-center gap-2"
                  >
                    🔄 Refresh
                  </button>
                  <button className="rounded-2xl border border-slate-700 bg-slate-800/70 px-5 py-3 text-sm font-medium transition hover:bg-slate-700">Export Report</button>
                  <div className={`ml-auto flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium ${isConnected ? 'bg-green-900/30 text-green-300 border border-green-700' : 'bg-red-900/30 text-red-300 border border-red-700'}`}>
                    <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
                    {isConnected ? 'Connected' : 'Reconnecting...'}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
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

            <div className="rounded-[30px] border border-slate-800 bg-slate-900/80 p-6">
              <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Selected stock</p>
                  <h2 className="text-2xl font-semibold text-white">{selectedName}</h2>
                  <p className="text-sm text-slate-400">Ticker: {selectedTicker}</p>
                </div>
                <div className="rounded-2xl bg-slate-950/80 px-4 py-3 text-sm text-slate-300">
                  {lastRefreshTime ? `Updated ${lastRefreshTime.toLocaleTimeString()}` : 'Waiting for data...'}
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="space-y-4">
                  <StockCard company={selectedCompany} />
                </div>
                <div className="space-y-4">
                  {isLoading ? (
                    <Loader />
                  ) : hasError ? (
                    <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-6 text-sm text-red-200">
                      <p className="font-semibold">Unable to load stock data.</p>
                      <p>{searchError || priceError || analysisError}</p>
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
                        <p className="mt-3 text-sm text-slate-400">Anomaly percentage: {analysisData?.statistics.anomaly_percentage?.toFixed(2) ?? '0.00'}%</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <StockChart data={analysisData?.data || []} symbol={selectedTicker} />
              <AnomalyGraph data={analysisData?.data || []} symbol={selectedTicker} />
            </div>
          </div>

          <aside className="space-y-6">
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
              <SearchBar
                query={query}
                onQueryChange={setQuery}
                onSearch={handleSearch}
                loading={searchLoading}
              />
            </motion.div>

            {/* Watchlist Toggle */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2">
              <button
                onClick={() => setShowWatchlist(false)}
                className={`flex-1 rounded-2xl px-4 py-3 text-sm font-medium transition ${!showWatchlist ? 'bg-sky-500 text-white' : 'border border-slate-700 bg-slate-800/70 text-slate-300 hover:bg-slate-700'}`}
              >
                Search Results
              </button>
              <button
                onClick={() => setShowWatchlist(true)}
                className={`flex-1 rounded-2xl px-4 py-3 text-sm font-medium transition ${showWatchlist ? 'bg-sky-500 text-white' : 'border border-slate-700 bg-slate-800/70 text-slate-300 hover:bg-slate-700'}`}
              >
                ⭐ Watchlist ({watchlist.length})
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-[30px] border border-slate-800 bg-slate-900/80 p-6">
              <h2 className="text-xl font-semibold text-white">{showWatchlist ? 'Your Watchlist' : 'Search Results'}</h2>
              <p className="mt-2 text-sm text-slate-400">
                {showWatchlist ? 'Manage your watched stocks' : 'Click a ticker to load live analysis.'}
              </p>

              <div className="mt-4 grid gap-4">
                {(showWatchlist ? watchlist : stockOptions).map((item) => {
                  const stock = showWatchlist ? { ticker: item, name: 'Watchlisted Stock' } : item;
                  return (
                    <div
                      key={stock.ticker}
                      className={`w-full rounded-3xl border px-4 py-4 text-left transition cursor-pointer flex items-center justify-between gap-4 ${stock.ticker === selectedTicker ? 'border-sky-400 bg-slate-950/90' : 'border-slate-800 bg-slate-900/80 hover:border-slate-600 hover:bg-slate-950/80'}`}
                    >
                      <div 
                        onClick={() => handleSelectTicker(stock.ticker, stock.name)}
                        className="flex-1"
                      >
                        <p className="text-sm font-semibold text-white">{stock.ticker}</p>
                        <p className="text-sm text-slate-400">{stock.name}</p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWatchlist(stock.ticker);
                        }}
                        className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.25em] text-slate-300 hover:bg-slate-700 transition flex-shrink-0"
                      >
                        {isInWatchlist(stock.ticker) ? '⭐' : '☆'}
                      </button>
                    </div>
                  );
                })}
                {(showWatchlist && watchlist.length === 0) && (
                  <div className="rounded-3xl border border-slate-700 bg-slate-950/50 p-6 text-center">
                    <p className="text-sm text-slate-400">No stocks in your watchlist yet. Add some from search results!</p>
                  </div>
                )}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-[30px] border border-slate-800 bg-slate-900/80 p-6">
              <h2 className="text-xl font-semibold">AI Market Insights</h2>
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl bg-slate-950/70 p-5">
                  <p className="text-sm font-medium text-sky-400">Dynamic signal</p>
                  <p className="mt-2 text-sm text-slate-400">Live backend analysis using Yahoo Finance data and anomaly detection on price history.</p>
                </div>
                <div className="rounded-2xl bg-slate-950/70 p-5">
                  <p className="text-sm font-medium text-purple-400">Trend detection</p>
                  <p className="mt-2 text-sm text-slate-400">The current model highlights unusual closing price movement and volume spikes.</p>
                </div>
                <div className="rounded-2xl bg-slate-950/70 p-5">
                  <p className="text-sm font-medium text-emerald-400">Connected backend</p>
                  <p className="mt-2 text-sm text-slate-400">The frontend now calls the FastAPI backend for real stock analysis instead of static mock data.</p>
                </div>
              </div>
            </motion.div>
          </aside>
        </motion.section>
      </div>
    </main>
  );
};

export default Dashboard;
