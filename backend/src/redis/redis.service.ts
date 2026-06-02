import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleDestroy {
  readonly client: Redis;

  constructor(config: ConfigService) {
    this.client = new Redis(config.getOrThrow<string>('REDIS_URL'), {
      maxRetriesPerRequest: 3,
      enableReadyCheck: true,
    });
  }

  async setOnline(userId: string, socketId: string) {
    await this.client.set(`online:user:${userId}`, socketId, 'EX', 60);
    await this.client.sadd(`socket:user:${userId}`, socketId);
  }

  async setOffline(userId: string, socketId?: string) {
    if (socketId) await this.client.srem(`socket:user:${userId}`, socketId);
    const sockets = await this.client.scard(`socket:user:${userId}`);
    if (sockets === 0) await this.client.del(`online:user:${userId}`);
  }

  async setTyping(conversationId: string, userId: string) {
    await this.client.set(`typing:${conversationId}:${userId}`, '1', 'EX', 8);
  }

  async stopTyping(conversationId: string, userId: string) {
    await this.client.del(`typing:${conversationId}:${userId}`);
  }

  async cacheUser(userId: string, payload: unknown) {
    await this.client.set(`user:${userId}`, JSON.stringify(payload), 'EX', 300);
  }

  async getCachedUser<T>(userId: string): Promise<T | null> {
    const value = await this.client.get(`user:${userId}`);
    return value ? (JSON.parse(value) as T) : null;
  }

  async onModuleDestroy() {
    await this.client.quit();
  }
}
