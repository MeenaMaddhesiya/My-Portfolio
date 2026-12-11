import logo from "../assets/cryptotrackerLogo.png";
import "./Footer.css";

const EXPLORE_LINKS = [
  { id: "home", label: "Home" },
  { id: "markets", label: "Markets" },
  { id: "watchlist", label: "Watchlist" },
  { id: "about", label: "About" },
];

const RESOURCE_LINKS = [
  { label: "Top Coins", tab: "markets" },
  { label: "Market Cap", tab: "markets" },
  {
    label: "CoinGecko API",
    href: "https://www.coingecko.com/en/api",
    external: true,
  },
  { label: "Project Info", tab: "about" },
];

const Footer = ({ onTabChange }) => {
  const currentYear = new Date().getFullYear();

  const handleTabClick = (tabId) => {
    onTabChange?.(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <a
              href="#home"
              className="footer-brand"
              onClick={(e) => {
                e.preventDefault();
                handleTabClick("home");
              }}
            >
              <img src={logo} alt="CryptoTracker Logo" className="footer-logo" />
              <span className="footer-brand-name">Crypto Tracker</span>
            </a>
            <p className="footer-tagline">
              Track live cryptocurrency prices, market capitalization rankings,
              and 24-hour market movements in one place.
            </p>
            <span className="footer-api-pill">
              <span className="footer-api-dot" aria-hidden="true" />
              Powered by CoinGecko API
            </span>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Explore</h3>
            <ul className="footer-list">
              {EXPLORE_LINKS.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="footer-link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleTabClick(id);
                    }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Resources</h3>
            <ul className="footer-list">
              {RESOURCE_LINKS.map(({ label, href, external, tab }) => (
                <li key={label}>
                  <a
                    href={href || `#${tab}`}
                    className="footer-link"
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    onClick={
                      tab
                        ? (e) => {
                            e.preventDefault();
                            handleTabClick(tab);
                          }
                        : undefined
                    }
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Disclaimer</h3>
            <p className="footer-disclaimer">
              Market figures are for informational purposes only and do not
              constitute financial or investment advice.
            </p>
            <button
              type="button"
              className="back-to-top-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              Back to top &uarr;
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {currentYear} CryptoTracker. All rights reserved.
          </p>
          <div className="footer-meta">
            <span>USD &middot; EUR &middot; INR</span>
            <span className="footer-divider" aria-hidden="true">
              |
            </span>
            <span>Real-time Crypto Dashboard</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
