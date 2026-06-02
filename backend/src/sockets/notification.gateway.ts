import { MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({ namespace: '/notification', cors: true })
export class NotificationGateway {
  @WebSocketServer()
  server!: Server;

  @SubscribeMessage('notification:subscribe')
  subscribe(@MessageBody() body: { userId: string }) {
    return { room: `user:${body.userId}` };
  }

  emitToUser(userId: string, notification: unknown) {
    this.server.to(`user:${userId}`).emit('notification:new', notification);
  }
}
