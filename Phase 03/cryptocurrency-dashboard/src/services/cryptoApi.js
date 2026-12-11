const BASE_URL = "https://api.coingecko.com/api/v3";
const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY;

async function apiFetch(path, signal) {
  const headers = API_KEY ? { "x-cg-demo-api-key": API_KEY } : {};
  const response = await fetch(`${BASE_URL}${path}`, { headers, signal });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
}

export function fetchCryptoData(currency = "usd", signal) {
  return apiFetch(
    `/coins/markets?vs_currency=${currency.toLowerCase()}&order=market_cap_desc&per_page=12&page=1&sparkline=false`,
    signal
  );
}

export function fetchCryptoHistory(coinId, currency = "usd", days = 7, signal) {
  return apiFetch(
    `/coins/${coinId}/market_chart?vs_currency=${currency.toLowerCase()}&days=${days}`,
    signal
  );
}
