// src/network/apiClient.ts
import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { Alert } from 'react-native';

const API_TIMEOUT = 20000; // 20 s
const API_BASE_URL = 'https://mocki.io/v1/'; // TODO: replace with your real URL

// ------------------------------------------------------------------
// Axios instance
// ------------------------------------------------------------------
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: { 'Content-Type': 'application/json' },
});

// ------------------------------------------------------------------
// Simple in-memory tokens (replace with secure storage later)
// ------------------------------------------------------------------
let accessToken: string | null = null;
let refreshToken: string | null = null;

export const setTokens = (tokens: { access: string; refresh: string }) => {
  accessToken = tokens.access;
  refreshToken = tokens.refresh;
};
export const clearTokens = () => {
  accessToken = null;
  refreshToken = null;
};

// ------------------------------------------------------------------
// Request interceptor
// ------------------------------------------------------------------
apiClient.interceptors.request.use(
  async (config: AxiosRequestConfig) => {
    if (accessToken) {
      config.headers = {
        ...(config.headers || {}),
        Authorization: `Bearer ${accessToken}`,
      };
    }
    (config as any).metadata = { startTime: new Date() };
    return config;
  },
  (error) => Promise.reject(error)
);

// ------------------------------------------------------------------
// Token refresh logic
// ------------------------------------------------------------------
let isRefreshing = false;
let pendingRequests: ((token: string | null) => void)[] = [];

const refreshAccessToken = async (): Promise<string> => {
  if (!refreshToken) throw new Error('No refresh token');
  const res = await axios.post(`${API_BASE_URL}/auth/refresh`, { refreshToken });
  const newToken = res.data?.token;
  accessToken = newToken;
  return newToken;
};

// ------------------------------------------------------------------
// Response interceptor
// ------------------------------------------------------------------
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    const meta = (response.config as any).metadata;
    if (meta) {
      const ms = new Date().getTime() - meta.startTime.getTime();
      console.log(`[${response.config.url}] ${response.status} (${ms} ms)`);
    }
    return response;
  },

  async (error: AxiosError) => {
    console.log('API error:', error?.message);

    // Network or timeout errors
    if (!error.response) {
      Alert.alert('Network Error', 'Please check your internet connection.');
      return Promise.reject(error);
    }

    const { status, config } = error.response;

    // ----------------------------------------------------------------
    // Handle 401 (token expired) → try refresh once
    // ----------------------------------------------------------------
    if (status === 401 && !(config as any)._retry) {
      if (isRefreshing) {
        // Queue until refresh finishes
        return new Promise((resolve, reject) => {
          pendingRequests.push((newToken) => {
            if (!newToken) reject(error);
            else {
              (config.headers as any).Authorization = `Bearer ${newToken}`;
              resolve(apiClient(config));
            }
          });
        });
      }

      (config as any)._retry = true;
      isRefreshing = true;

      try {
        const newToken = await refreshAccessToken();
        pendingRequests.forEach((cb) => cb(newToken));
        pendingRequests = [];
        return apiClient(config);
      } catch (refreshErr) {
        pendingRequests.forEach((cb) => cb(null));
        pendingRequests = [];
        Alert.alert('Session Expired', 'Please log in again.');
        clearTokens();
        return Promise.reject(refreshErr);
      } finally {
        isRefreshing = false;
      }
    }

    // ----------------------------------------------------------------
    // Handle all other 4xx / 5xx errors
    // ----------------------------------------------------------------
    const message =
      (error.response.data as any)?.message ||
      `Server error (${status})`;
    Alert.alert('Error', message);

    return Promise.reject(error);
  }
);

export default apiClient;
