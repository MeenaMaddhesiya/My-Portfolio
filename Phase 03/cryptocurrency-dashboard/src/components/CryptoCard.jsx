import { formatCurrency } from "../utils/currency";
import "./CryptoCard.css";

const CryptoCard = ({
  crypto,
  currency = "USD",
  onSelect,
  isWatchlisted = false,
  onToggleWatchlist,
}) => {
  const change24h = crypto.price_change_percentage_24h ?? 0;
  const isPositive = change24h >= 0;

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect?.(crypto);
    }
  };

  return (
    <article
      className="crypto-card"
      role="button"
      tabIndex={0}
      aria-label={`View ${crypto.name} price chart`}
      onClick={() => onSelect?.(crypto)}
      onKeyDown={handleKeyDown}
    >
      <div className="crypto-card-header">
        <img
          src={crypto.image}
          alt={`${crypto.name} logo`}
          className="crypto-logo"
        />
        <div className="crypto-identity">
          <h2 className="crypto-name">{crypto.name}</h2>
          <span className="crypto-symbol">
            #{crypto.market_cap_rank ?? "—"} &middot;{" "}
            {crypto.symbol.toUpperCase()}
          </span>
        </div>

        <button
          type="button"
          className={`watchlist-btn ${isWatchlisted ? "is-saved" : ""}`}
          aria-label={
            isWatchlisted
              ? `Remove ${crypto.name} from watchlist`
              : `Add ${crypto.name} to watchlist`
          }
          onClick={(e) => {
            e.stopPropagation();
            onToggleWatchlist?.(crypto.id);
          }}
        >
          {isWatchlisted ? "★" : "☆"}
        </button>
      </div>

      <div className="crypto-price-row">
        <span className="crypto-price">
          {formatCurrency(crypto.current_price, currency)}
        </span>
        <span
          className={`crypto-change ${isPositive ? "positive" : "negative"}`}
        >
          {isPositive ? "+" : ""}
          {change24h.toFixed(2)}%
        </span>
      </div>

      <div className="crypto-stats">
        <div className="crypto-stat">
          <span className="stat-label">Market Cap</span>
          <span className="stat-value">
            {formatCurrency(crypto.market_cap, currency, true)}
          </span>
        </div>
        <div className="crypto-stat">
          <span className="stat-label">24h Volume</span>
          <span className="stat-value">
            {formatCurrency(crypto.total_volume, currency, true)}
          </span>
        </div>
      </div>
    </article>
  );
};

export default CryptoCard;
