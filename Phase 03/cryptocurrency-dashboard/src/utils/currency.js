export const CURRENCIES = [
  { code: "USD", symbol: "$", locale: "en-US" },
  { code: "EUR", symbol: "€", locale: "en-IE" },
  { code: "INR", symbol: "₹", locale: "en-IN" },
];

export function formatCurrency(value, currencyCode = "USD", compact = false) {
  const num = Number(value);
  if (Number.isNaN(num)) return "—";

  const entry =
    CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0];

  if (compact) {
    return new Intl.NumberFormat(entry.locale, {
      style: "currency",
      currency: entry.code,
      notation: "compact",
      maximumFractionDigits: 2,
    }).format(num);
  }

  const maxFractionDigits = num < 1 ? 6 : 2;
  return new Intl.NumberFormat(entry.locale, {
    style: "currency",
    currency: entry.code,
    minimumFractionDigits: 2,
    maximumFractionDigits: maxFractionDigits,
  }).format(num);
}
