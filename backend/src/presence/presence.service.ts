import { Injectable } from '@nestjs/common';
import { RedisService } from '../redis/redis.service';

@Injectable()
export class PresenceService {
  constructor(private readonly redis: RedisService) {}

  markOnline(userId: string, socketId: string) {
    return this.redis.setOnline(userId, socketId);
  }

  markOffline(userId: string, socketId?: string) {
    return this.redis.setOffline(userId, socketId);
  }

  startTyping(conversationId: string, userId: string) {
    return this.redis.setTyping(conversationId, userId);
  }

  stopTyping(conversationId: string, userId: string) {
    return this.redis.stopTyping(conversationId, userId);
  }
}
