import * as SecureStore from 'expo-secure-store';
import { API_BASE_URL } from '../config/api';

const ACCESS_TOKEN_KEY = 'mm_access_token';
const REFRESH_TOKEN_KEY = 'mm_refresh_token';

let onSessionExpiredCallback: (() => void) | null = null;
let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];

export const setSessionExpiredCallback = (callback: () => void) => {
  onSessionExpiredCallback = callback;
};

const subscribeTokenRefresh = (cb: (token: string) => void) => {
  refreshSubscribers.push(cb);
};

const onRefreshed = (token: string) => {
  refreshSubscribers.forEach((cb) => cb(token));
  refreshSubscribers = [];
};

export const getAccessToken = async () => {
  return await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
};

export const getRefreshToken = async () => {
  return await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
};

export const saveTokens = async (accessToken: string, refreshToken: string) => {
  await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken);
  await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken);
};

export const clearTokens = async () => {
  await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
  await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
};

// Helper to make API requests with automatic retry and refresh
async function request(
  endpoint: string,
  options: RequestInit = {}
): Promise<any> {
  const url = `${API_BASE_URL}${endpoint}`;
  const accessToken = await getAccessToken();

  const headers = new Headers(options.headers || {});
  headers.set('Content-Type', 'application/json');
  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`);
  }

  const config = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(url, config);

    // Handle 401 Unauthorized (Expired Access Token)
    if (response.status === 401) {
      const refreshToken = await getRefreshToken();

      if (!refreshToken) {
        handleSessionExpired();
        throw new Error('Session expired');
      }

      // If we are already refreshing, queue this request
      if (isRefreshing) {
        return new Promise((resolve) => {
          subscribeTokenRefresh(async (newToken: string) => {
            headers.set('Authorization', `Bearer ${newToken}`);
            resolve(await request(endpoint, options));
          });
        });
      }

      isRefreshing = true;

      try {
        const refreshRes = await fetch(`${API_BASE_URL}/auth/refresh`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken }),
        });

        if (!refreshRes.ok) {
          throw new Error('Refresh token invalid');
        }

        const refreshData = await refreshRes.json();
        if (refreshData.success && refreshData.data) {
          const { accessToken: newAccess, refreshToken: newRefresh } = refreshData.data;
          await saveTokens(newAccess, newRefresh);
          isRefreshing = false;
          onRefreshed(newAccess);

          // Retry the original request
          headers.set('Authorization', `Bearer ${newAccess}`);
          return await request(endpoint, options);
        } else {
          throw new Error('Token refresh response failed');
        }
      } catch (err) {
        isRefreshing = false;
        handleSessionExpired();
        throw new Error('Session expired');
      }
    }

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error?.message || data.message || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error(`API Error on ${endpoint}:`, error);
    throw error;
  }
}

function handleSessionExpired() {
  clearTokens();
  if (onSessionExpiredCallback) {
    onSessionExpiredCallback();
  }
}

export const apiClient = {
  get: (endpoint: string, options?: Omit<RequestInit, 'method'>) =>
    request(endpoint, { ...options, method: 'GET' }),

  post: (endpoint: string, body?: any, options?: Omit<RequestInit, 'method' | 'body'>) =>
    request(endpoint, {
      ...options,
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    }),

  patch: (endpoint: string, body?: any, options?: Omit<RequestInit, 'method' | 'body'>) =>
    request(endpoint, {
      ...options,
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
    }),

  put: (endpoint: string, body?: any, options?: Omit<RequestInit, 'method' | 'body'>) =>
    request(endpoint, {
      ...options,
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    }),

  delete: (endpoint: string, options?: Omit<RequestInit, 'method'>) =>
    request(endpoint, { ...options, method: 'DELETE' }),
};
