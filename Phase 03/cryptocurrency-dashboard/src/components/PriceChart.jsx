import { useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";
import { fetchCryptoHistory } from "../services/cryptoApi";
import { formatCurrency } from "../utils/currency";
import "./PriceChart.css";

const PriceChart = ({ crypto, currency = "USD", onClose }) => {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);
  const [days, setDays] = useState(7);
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!crypto) return;
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [crypto, onClose]);

  useEffect(() => {
    if (!crypto) return;
    const controller = new AbortController();

    const loadHistory = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await fetchCryptoHistory(
          crypto.id,
          currency,
          days,
          controller.signal
        );
        setPrices(data.prices || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load price history.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadHistory();
    return () => controller.abort();
  }, [crypto, currency, days]);

  useEffect(() => {
    if (!canvasRef.current || prices.length === 0) return;

    chartRef.current?.destroy();
    chartRef.current = new Chart(canvasRef.current, {
      type: "line",
      data: {
        labels: prices.map(([ts]) =>
          new Date(ts).toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
          })
        ),
        datasets: [
          {
            label: `${crypto.name} (${currency})`,
            data: prices.map(([, price]) => price),
            borderColor: "#2563eb",
            backgroundColor: "rgba(37, 99, 235, 0.12)",
            fill: true,
            tension: 0.3,
            pointRadius: 0,
            pointHoverRadius: 5,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => formatCurrency(ctx.parsed.y, currency),
            },
          },
        },
        scales: {
          y: {
            ticks: {
              callback: (val) => formatCurrency(val, currency, true),
            },
          },
        },
      },
    });

    return () => chartRef.current?.destroy();
  }, [prices, crypto, currency]);

  if (!crypto) return null;

  return (
    <div
      className="chart-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${crypto.name} historical price chart`}
      onClick={onClose}
    >
      <div className="chart-modal" onClick={(e) => e.stopPropagation()}>
        <div className="chart-header">
          <div className="chart-title">
            <img src={crypto.image} alt={crypto.name} />
            <div>
              <h2>
                {crypto.name} ({crypto.symbol.toUpperCase()})
              </h2>
              <span className="chart-current-price">
                {formatCurrency(crypto.current_price, currency)}
              </span>
            </div>
          </div>

          <div className="chart-controls">
            {[7, 30, 90].map((d) => (
              <button
                key={d}
                type="button"
                className={days === d ? "day-btn active" : "day-btn"}
                onClick={() => setDays(d)}
              >
                {d}D
              </button>
            ))}
            <button
              type="button"
              className="close-btn"
              onClick={onClose}
              aria-label="Close chart"
            >
              &times;
            </button>
          </div>
        </div>

        <div className="chart-body">
          {loading && <p className="chart-msg">Loading chart...</p>}
          {error && <p className="chart-msg error">{error}</p>}
          {!loading && !error && <canvas ref={canvasRef} />}
        </div>
      </div>
    </div>
  );
};

export default PriceChart;
