import { apiClient } from './client';

export type Platform = 'ios' | 'android' | 'web' | 'desktop';

export type LoginPayload = {
  identifier: string;
  password: string;
  platform: Platform;
  deviceName?: string;
};

export type RegisterPayload = {
  username: string;
  email: string;
  password: string;
  platform: Platform;
  deviceName?: string;
};

export const authApi = {
  login: (payload: LoginPayload) => apiClient('/auth/login', { method: 'POST', body: JSON.stringify(payload), auth: false }),
  register: (payload: RegisterPayload) => apiClient('/auth/register', { method: 'POST', body: JSON.stringify(payload), auth: false }),
  refresh: (payload: { refreshToken: string; sessionId: string }) => apiClient('/auth/refresh', { method: 'POST', body: JSON.stringify(payload), auth: false }),
  logout: (sessionId: string) => apiClient('/auth/logout', { method: 'POST', body: JSON.stringify({ sessionId }) }),
};
