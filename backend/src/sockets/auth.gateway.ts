import { ConnectedSocket, SubscribeMessage, WebSocketGateway } from '@nestjs/websockets';
import { Socket } from 'socket.io';

@WebSocketGateway({ namespace: '/auth', cors: true })
export class AuthGateway {
  @SubscribeMessage('auth:connect')
  connect(@ConnectedSocket() socket: Socket) {
    return { socketId: socket.id, connected: true };
  }

  @SubscribeMessage('auth:disconnect')
  disconnect(@ConnectedSocket() socket: Socket) {
    socket.disconnect(true);
    return { disconnected: true };
  }
}
