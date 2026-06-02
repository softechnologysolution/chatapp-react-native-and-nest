import { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { PresenceService } from './presence.service';

@WebSocketGateway({ namespace: '/presence', cors: true })
export class PresenceGateway {
  @WebSocketServer()
  server!: Server;

  constructor(private readonly presence: PresenceService) {}

  @SubscribeMessage('presence:update')
  async updatePresence(@ConnectedSocket() socket: Socket, @MessageBody() body: { userId: string; online: boolean }) {
    if (body.online) {
      await this.presence.markOnline(body.userId, socket.id);
      this.server.emit('user:online', { userId: body.userId });
    } else {
      await this.presence.markOffline(body.userId, socket.id);
      this.server.emit('user:offline', { userId: body.userId });
    }
  }
}
