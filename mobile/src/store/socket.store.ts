import { create } from 'zustand';
import { Socket } from 'socket.io-client';
import { createChatSocket } from '../../src/sockets/socket.client';

type SocketState = {
  chatSocket: Socket | null;
  connectChat: (token?: string) => void;
  disconnectChat: () => void;
};

export const useSocketStore = create<SocketState>((set, get) => ({
  chatSocket: null,
  connectChat: (token) => {
    const existing = get().chatSocket;
    if (existing?.connected) return;
    const socket = createChatSocket(token);
    socket.connect();
    set({ chatSocket: socket });
  },
  disconnectChat: () => {
    get().chatSocket?.disconnect();
    set({ chatSocket: null });
  },
}));
