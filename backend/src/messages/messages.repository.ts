import { Inject, Injectable } from '@nestjs/common';
import { and, desc, eq, isNull, lt } from 'drizzle-orm';
import { DB, Database } from '../database/database.providers';
import { messageAttachments, messageReads, messageReactions, messages } from '../database/schema';

@Injectable()
export class MessagesRepository {
  constructor(@Inject(DB) private readonly db: Database) {}

  async create(payload: typeof messages.$inferInsert, attachments: Array<typeof messageAttachments.$inferInsert> = []) {
    return this.db.transaction(async (tx) => {
      const [message] = await tx.insert(messages).values(payload).returning();
      if (attachments.length) {
        await tx.insert(messageAttachments).values(attachments.map((a) => ({ ...a, messageId: message.id })));
      }
      return message;
    });
  }

  list(conversationId: string, limit = 30, cursor?: string) {
    return this.db
      .select()
      .from(messages)
      .where(
        and(
          eq(messages.conversationId, conversationId),
          isNull(messages.deletedAt),
          cursor ? lt(messages.createdAt, new Date(cursor)) : undefined,
        ),
      )
      .orderBy(desc(messages.createdAt))
      .limit(limit);
  }

  async update(id: string, payload: Partial<typeof messages.$inferInsert>) {
    const [updated] = await this.db
      .update(messages)
      .set({ ...payload, editedAt: new Date() })
      .where(eq(messages.id, id))
      .returning();
    return updated;
  }

  async delete(id: string) {
    const [updated] = await this.db.update(messages).set({ deletedAt: new Date() }).where(eq(messages.id, id)).returning();
    return updated;
  }

  async markRead(messageId: string, userId: string) {
    const [read] = await this.db
      .insert(messageReads)
      .values({ messageId, userId })
      .onConflictDoNothing()
      .returning();
    return read;
  }

  async addReaction(messageId: string, userId: string, emoji: string) {
    const [reaction] = await this.db
      .insert(messageReactions)
      .values({ messageId, userId, emoji })
      .onConflictDoNothing()
      .returning();
    return reaction;
  }
}
