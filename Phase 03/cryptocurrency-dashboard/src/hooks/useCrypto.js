import { useCallback, useEffect, useState } from "react";
import { fetchCryptoData } from "../services/cryptoApi";

export const useCrypto = (currency = "USD") => {
  const [cryptoData, setCryptoData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshTick, setRefreshTick] = useState(0);

  const refetch = useCallback(() => {
    setRefreshTick((tick) => tick + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const getCryptoData = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchCryptoData(currency, controller.signal);
        setCryptoData(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    getCryptoData();

    return () => controller.abort();
  }, [currency, refreshTick]);

  return { cryptoData, loading, error, refetch };
};
