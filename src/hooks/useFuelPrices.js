import { useCallback, useEffect, useState } from 'react';
import { getFuelPrices } from '../services/recopeService';

const toConnectionError = (error) => ({
  message: error.response?.data?.message || error.message || 'No fue posible conectar con RECOPE.',
  statusCode: error.response?.status ?? null,
});

export const useFuelPrices = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const fetchPrices = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await getFuelPrices();
      setData(result);
    } catch (requestError) {
      const connectionError = toConnectionError(requestError);
      console.error('[Fuel CR] Error al consultar RECOPE', connectionError);
      setError(connectionError);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPrices();
  }, [fetchPrices]);

  return { loading, error, data, fetchPrices };
};
