import axios from 'axios';
import { RECOPE_API } from '../constants/api';

export const apiClient = axios.create({
  baseURL: RECOPE_API.proxyBaseUrl,
  timeout: 15000,
  headers: { Accept: 'application/json' },
});
