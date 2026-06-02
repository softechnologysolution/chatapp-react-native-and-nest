import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { MessagesService } from '../messages/messages.service';
import { PresenceService } from '../presence/presence.service';

@WebSocketGateway({ namespace: '/chat', cors: true })
export class ChatGateway {
  @WebSocketServer()
  server!: Server;

  constructor(
    private readonly messages: MessagesService,
    private readonly presence: PresenceService,
  ) {}

  @SubscribeMessage('conversation:join')
  join(@ConnectedSocket() socket: Socket, @MessageBody() body: { conversationId: string }) {
    socket.join(`conversation:${body.conversationId}`);
    return { joined: true };
  }

  @SubscribeMessage('message:send')
  async send(@MessageBody() body: any) {
    const message = await this.messages.create(body.senderId, body);
    this.server.to(`conversation:${message.conversationId}`).emit('message:received', message);
    return message;
  }

  @SubscribeMessage('message:update')
  async update(@MessageBody() body: { userId: string; messageId: string; content: string }) {
    const message = await this.messages.update(body.userId, body.messageId, { content: body.content });
    this.server.to(`conversation:${message.conversationId}`).emit('message:update', message);
    return message;
  }

  @SubscribeMessage('message:delete')
  async delete(@MessageBody() body: { userId: string; messageId: string }) {
    const message = await this.messages.delete(body.userId, body.messageId);
    this.server.to(`conversation:${message.conversationId}`).emit('message:delete', { id: message.id });
    return message;
  }

  @SubscribeMessage('message:read')
  async read(@MessageBody() body: { userId: string; messageId: string; conversationId: string }) {
    const read = await this.messages.markRead(body.userId, body.messageId);
    this.server.to(`conversation:${body.conversationId}`).emit('message:read', read);
    return read;
  }

  @SubscribeMessage('typing:start')
  async typingStart(@MessageBody() body: { conversationId: string; userId: string }) {
    await this.presence.startTyping(body.conversationId, body.userId);
    this.server.to(`conversation:${body.conversationId}`).emit('typing:start', body);
  }

  @SubscribeMessage('typing:stop')
  async typingStop(@MessageBody() body: { conversationId: string; userId: string }) {
    await this.presence.stopTyping(body.conversationId, body.userId);
    this.server.to(`conversation:${body.conversationId}`).emit('typing:stop', body);
  }

  @SubscribeMessage('reaction:add')
  async reactionAdd(@MessageBody() body: { userId: string; messageId: string; conversationId: string; emoji: string }) {
    const reaction = await this.messages.react(body.userId, body.messageId, body.emoji);
    this.server.to(`conversation:${body.conversationId}`).emit('reaction:add', reaction);
    return reaction;
  }
}
