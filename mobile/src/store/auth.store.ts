import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { authApi, LoginPayload, RegisterPayload } from '../../src/api/auth.api';

type AuthState = {
  user: any | null;
  accessToken: string | null;
  refreshToken: string | null;
  sessionId: string | null;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  accessToken: null,
  refreshToken: null,
  sessionId: null,

  login: async (payload) => {
    const response: any = await authApi.login(payload);
    await SecureStore.setItemAsync('accessToken', response.accessToken);
    await SecureStore.setItemAsync('refreshToken', response.refreshToken);
    await SecureStore.setItemAsync('sessionId', response.sessionId);
    set(response);
  },

  register: async (payload) => {
    const response: any = await authApi.register(payload);
    await SecureStore.setItemAsync('accessToken', response.accessToken);
    await SecureStore.setItemAsync('refreshToken', response.refreshToken);
    await SecureStore.setItemAsync('sessionId', response.sessionId);
    set(response);
  },

  logout: async () => {
    const sessionId = get().sessionId;
    if (sessionId) await authApi.logout(sessionId).catch(() => null);
    await SecureStore.deleteItemAsync('accessToken');
    await SecureStore.deleteItemAsync('refreshToken');
    await SecureStore.deleteItemAsync('sessionId');
    set({ user: null, accessToken: null, refreshToken: null, sessionId: null });
  },
}));
