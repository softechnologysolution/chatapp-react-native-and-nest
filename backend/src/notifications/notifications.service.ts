import { Injectable } from '@nestjs/common';
import { NotificationsRepository } from './notifications.repository';

@Injectable()
export class NotificationsService {
  constructor(private readonly repo: NotificationsRepository) {}

  list(userId: string) {
    return this.repo.list(userId);
  }

  create(userId: string, type: any, title: string, body: string, data: Record<string, unknown> = {}) {
    return this.repo.create({ userId, type, title, body, data });
  }

  markRead(userId: string, id: string) {
    return this.repo.markRead(userId, id);
  }
}
