import { Inject, Injectable } from '@nestjs/common';
import { and, eq } from 'drizzle-orm';
import { DB, Database } from '../database/database.providers';
import { contactRequests, contacts } from '../database/schema';

@Injectable()
export class ContactsRepository {
  constructor(@Inject(DB) private readonly db: Database) {}

  async sendRequest(senderId: string, receiverId: string) {
    const [request] = await this.db.insert(contactRequests).values({ senderId, receiverId }).returning();
    return request;
  }

  async respond(requestId: string, status: 'accepted' | 'rejected') {
    const [request] = await this.db
      .update(contactRequests)
      .set({ status, respondedAt: new Date() })
      .where(eq(contactRequests.id, requestId))
      .returning();

    if (request && status === 'accepted') {
      await this.db.insert(contacts).values([
        { ownerId: request.senderId, contactUserId: request.receiverId },
        { ownerId: request.receiverId, contactUserId: request.senderId },
      ]).onConflictDoNothing();
    }
    return request;
  }

  list(ownerId: string) {
    return this.db.select().from(contacts).where(eq(contacts.ownerId, ownerId));
  }

  async remove(ownerId: string, contactUserId: string) {
    await this.db.delete(contacts).where(
      and(eq(contacts.ownerId, ownerId), eq(contacts.contactUserId, contactUserId)),
    );
    return { success: true };
  }
}
