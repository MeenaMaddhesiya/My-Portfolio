# Crypto Tracker — Cryptocurrency Dashboard

A responsive React + Vite cryptocurrency dashboard powered by the CoinGecko API and Chart.js.

## Features
- Live top cryptocurrencies by market cap (`USD`, `EUR`, `INR`)
- Instant coin search by name or symbol
- Persistent browser watchlist (`localStorage`)
- Interactive popup price history charts (`7D`, `30D`, `90D`) using `chart.js`
- Responsive navbar, mobile menu, and multi-column footer

## Project Structure
```text
src/
├── assets/          # Brand logo & static images
├── components/      # Navbar, CryptoCard, PriceChart, Footer (+ component CSS)
├── hooks/           # useCrypto custom data-fetching hook
├── services/        # CoinGecko API client (cryptoApi.js)
├── utils/           # Shared currency formatting helpers
├── App.jsx          # Main dashboard layout & state
└── main.jsx         # React entry point
```

## Setup & Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file from `.env.example` and add your CoinGecko Demo API key:
   ```env
   VITE_COINGECKO_API_KEY=your_coingecko_demo_api_key_here
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

## Deployment
1. Run lint and production build:
   ```bash
   npm run lint
   npm run build
   ```
2. Deploy the generated `dist/` folder to Vercel, Netlify, or Cloudflare Pages, and configure `VITE_COINGECKO_API_KEY` in your hosting provider's environment variables.
