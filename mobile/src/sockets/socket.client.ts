import { io, Socket } from 'socket.io-client';

const SOCKET_URL = process.env.EXPO_PUBLIC_SOCKET_URL ?? 'http://localhost:4000';

export function createChatSocket(token?: string): Socket {
  return io(`${SOCKET_URL}/chat`, {
    transports: ['websocket'],
    auth: { token },
    autoConnect: false,
  });
}

export function createPresenceSocket(token?: string): Socket {
  return io(`${SOCKET_URL}/presence`, {
    transports: ['websocket'],
    auth: { token },
    autoConnect: false,
  });
}

export function createNotificationSocket(token?: string): Socket {
  return io(`${SOCKET_URL}/notification`, {
    transports: ['websocket'],
    auth: { token },
    autoConnect: false,
  });
}
