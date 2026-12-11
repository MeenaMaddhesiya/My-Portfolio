import { useState } from "react";
import logo from "../assets/cryptotrackerLogo.png";
import { CURRENCIES } from "../utils/currency";
import "./Navbar.css";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "markets", label: "Markets" },
  { id: "watchlist", label: "Watchlist" },
  { id: "about", label: "About" },
];

function Navbar({
  activeTab = "home",
  onTabChange,
  watchlistCount = 0,
  searchQuery = "",
  onSearchChange,
  currency = "USD",
  onCurrencyChange,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const selectTab = (id) => {
    onTabChange?.(id);
    setMenuOpen(false);
  };

  return (
    <header className="navbar-header">
      <nav className="navbar" aria-label="Primary navigation">
        <div className="navbar-left">
          <button
            type="button"
            className="navbar-logo"
            onClick={() => selectTab("home")}
          >
            <img src={logo} alt="CryptoTracker Logo" className="logo" />
            <div className="brand-copy">
              <span className="app-name">Crypto Tracker</span>
              <span className="live-badge">
                <span className="live-dot" aria-hidden="true" />
                Live Market
              </span>
            </div>
          </button>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className={`hamburger ${menuOpen ? "is-open" : ""}`} />
        </button>

        <div className={`navbar-collapse ${menuOpen ? "is-open" : ""}`}>
          <ul className="navbar-links">
            {NAV_ITEMS.map(({ id, label }) => (
              <li key={id}>
                <button
                  type="button"
                  className={activeTab === id ? "nav-link active" : "nav-link"}
                  aria-current={activeTab === id ? "page" : undefined}
                  onClick={() => selectTab(id)}
                >
                  <span>{label}</span>
                  {id === "watchlist" && watchlistCount > 0 && (
                    <span className="nav-count">{watchlistCount}</span>
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <div className="navbar-search">
              <svg
                className="search-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange?.(e.target.value)}
                placeholder="Search coin (BTC, ETH)..."
                aria-label="Search cryptocurrencies"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear"
                  aria-label="Clear search"
                  onClick={() => onSearchChange?.("")}
                >
                  &times;
                </button>
              )}
            </div>

            <label className="currency-select-wrap">
              <span className="sr-only">Display currency</span>
              <select
                className="currency-select"
                value={currency}
                onChange={(e) => onCurrencyChange?.(e.target.value)}
                aria-label="Select currency"
              >
                {CURRENCIES.map(({ code, symbol }) => (
                  <option key={code} value={code}>
                    {code} ({symbol})
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
