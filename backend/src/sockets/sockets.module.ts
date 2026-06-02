import { Module } from '@nestjs/common';
import { MessagesModule } from '../messages/messages.module';
import { PresenceModule } from '../presence/presence.module';
import { AuthGateway } from './auth.gateway';
import { ChatGateway } from './chat.gateway';
import { NotificationGateway } from './notification.gateway';

@Module({
  imports: [MessagesModule, PresenceModule],
  providers: [AuthGateway, ChatGateway, NotificationGateway],
  exports: [NotificationGateway],
})
export class SocketsModule {}
