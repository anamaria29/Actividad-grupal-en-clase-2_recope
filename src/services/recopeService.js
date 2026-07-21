import { RECOPE_API } from '../constants/api';
import { apiClient } from './apiClient';

const getRecordCount = (payload) => (Array.isArray(payload) ? payload.length : 1);

export const getFuelPrices = async () => {
  const startedAt = performance.now();
  const requestedAt = new Date().toISOString();
  const response = await apiClient.get(RECOPE_API.fuelPricesPath);
  const responseTime = Math.round(performance.now() - startedAt);
  const endpoint = `${RECOPE_API.baseUrl}${RECOPE_API.fuelPricesPath}`;

  console.info('[Fuel CR] Consulta RECOPE exitosa', {
    endpoint,
    requestedAt,
    responseTime: `${responseTime} ms`,
  });

  return {
    payload: response.data,
    metadata: {
      endpoint,
      requestedAt,
      responseTime,
      statusCode: response.status,
      recordCount: getRecordCount(response.data),
    },
  };
};
