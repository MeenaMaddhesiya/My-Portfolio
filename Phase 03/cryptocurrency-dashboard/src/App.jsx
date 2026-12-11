import { useEffect, useState } from "react";
import "./App.css";
import CryptoCard from "./components/CryptoCard";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import PriceChart from "./components/PriceChart";
import { useCrypto } from "./hooks/useCrypto";

const WATCHLIST_STORAGE_KEY = "crypto_tracker_watchlist";

function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [selectedCrypto, setSelectedCrypto] = useState(null);
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem(WATCHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const { cryptoData, loading, error, refetch } = useCrypto(currency);

  useEffect(() => {
    try {
      localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(watchlist));
    } catch {
      // Ignore storage write errors in restricted browsing modes
    }
  }, [watchlist]);

  const toggleWatchlist = (coinId) => {
    setWatchlist((prev) =>
      prev.includes(coinId)
        ? prev.filter((id) => id !== coinId)
        : [...prev, coinId]
    );
  };

  const visibleCryptos = cryptoData.filter((crypto) => {
    if (activeTab === "watchlist" && !watchlist.includes(crypto.id)) {
      return false;
    }
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return (
      crypto.name.toLowerCase().includes(query) ||
      crypto.symbol.toLowerCase().includes(query)
    );
  });

  return (
    <div className="app-layout" id="home">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        watchlistCount={watchlist.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        currency={currency}
        onCurrencyChange={setCurrency}
      />

      <main className="main-content" id={activeTab}>
        {activeTab === "about" ? (
          <section className="about-card">
            <h1>About Crypto Tracker</h1>
            <p>
              Crypto Tracker is a lightweight React dashboard powered by the
              CoinGecko API and Chart.js. Switch currencies in the navbar, star
              coins to build a persistent watchlist, and click any coin card to
              inspect its 7D, 30D, or 90D price history.
            </p>
            <button
              type="button"
              className="refresh-btn"
              onClick={() => setActiveTab("markets")}
            >
              Explore Live Markets
            </button>
          </section>
        ) : (
          <>
            <div className="dashboard-header">
              <div>
                <h1>
                  {activeTab === "watchlist"
                    ? "Your Watchlist"
                    : "Cryptocurrency Dashboard"}
                </h1>
                <p className="dashboard-subtitle">
                  {activeTab === "watchlist"
                    ? "Saved coins stored in your browser. Click any card for price history."
                    : `Top cryptocurrencies by market capitalization (${currency}). Click any card for price history.`}
                </p>
              </div>
              <button
                type="button"
                className="refresh-btn"
                onClick={refetch}
                disabled={loading}
              >
                {loading ? "Refreshing..." : "Refresh Prices"}
              </button>
            </div>

            {loading && (
              <p className="dashboard-status">
                Loading cryptocurrency prices...
              </p>
            )}

            {error && (
              <div className="dashboard-error" role="alert">
                <span>
                  Failed to load cryptocurrency data: {error.message}
                </span>
                <button
                  type="button"
                  className="retry-btn"
                  onClick={refetch}
                >
                  Retry
                </button>
              </div>
            )}

            {!loading && !error && visibleCryptos.length === 0 && (
              <p className="dashboard-status">
                {activeTab === "watchlist" && !searchQuery
                  ? "Your watchlist is empty. Click the star icon on any coin card to save it here."
                  : `No cryptocurrencies match "${searchQuery}".`}
              </p>
            )}

            <div className="crypto-grid">
              {visibleCryptos.map((crypto) => (
                <CryptoCard
                  key={crypto.id}
                  crypto={crypto}
                  currency={currency}
                  onSelect={setSelectedCrypto}
                  isWatchlisted={watchlist.includes(crypto.id)}
                  onToggleWatchlist={toggleWatchlist}
                />
              ))}
            </div>
          </>
        )}
      </main>

      <PriceChart
        crypto={selectedCrypto}
        currency={currency}
        onClose={() => setSelectedCrypto(null)}
      />

      <Footer onTabChange={setActiveTab} />
    </div>
  );
}

export default App;
