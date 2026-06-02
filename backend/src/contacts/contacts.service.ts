import { Injectable } from '@nestjs/common';
import { ContactsRepository } from './contacts.repository';

@Injectable()
export class ContactsService {
  constructor(private readonly repo: ContactsRepository) {}

  sendRequest(senderId: string, receiverId: string) {
    return this.repo.sendRequest(senderId, receiverId);
  }

  respond(requestId: string, action: 'accept' | 'reject') {
    return this.repo.respond(requestId, action === 'accept' ? 'accepted' : 'rejected');
  }

  list(userId: string) {
    return this.repo.list(userId);
  }

  remove(userId: string, contactUserId: string) {
    return this.repo.remove(userId, contactUserId);
  }
}
