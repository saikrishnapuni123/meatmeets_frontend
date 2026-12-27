import * as SecureStore from 'expo-secure-store';
import { API_BASE_URL } from '../config/api';

const ACCESS_TOKEN_KEY = 'mm_access_token';
const REFRESH_TOKEN_KEY = 'mm_refresh_token';

let onSessionExpiredCallback: (() => void) | null = null;
let refreshing: Promise<void> | null = null;

export const setSessionExpiredCallback = (callback: () => void) => {
  onSessionExpiredCallback = callback;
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

/** Gets a new access token. Requests that need one at the same time share one refresh. */
const refreshSession = () => {
  refreshing ??= (async () => {
    const refreshToken = await getRefreshToken();
    const res =
      refreshToken &&
      (await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      }));
    // Only a refused token signs the customer out. A server or network fault does not.
    if (!res || res.status === 401) {
      handleSessionExpired();
      throw new Error('Please sign in again');
    }
    if (!res.ok) throw new Error('Could not reach MeatMeets. Please try again.');
    const { data } = await res.json();
    await saveTokens(data.accessToken, data.refreshToken);
  })().finally(() => {
    refreshing = null;
  });
  return refreshing;
};

async function request(
  endpoint: string,
  options: RequestInit = {},
  isRetry = false
): Promise<any> {
  const accessToken = await getAccessToken();
  const headers = new Headers(options.headers || {});
  headers.set('Content-Type', 'application/json');
  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`);
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, { ...options, headers });

    if (response.status === 401 && !isRetry) {
      await refreshSession();
      return await request(endpoint, options, true);
    }

    // A host's own error page is not JSON.
    const data = await response.json().catch(() => null);
    if (!response.ok || !data) {
      throw new Error(data?.error?.message || 'Could not reach MeatMeets. Please try again.');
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
