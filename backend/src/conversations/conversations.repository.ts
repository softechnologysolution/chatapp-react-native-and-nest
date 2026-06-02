import { Inject, Injectable } from "@nestjs/common";
import { and, desc, eq, inArray, isNull } from "drizzle-orm";
import { DB, Database } from "../database/database.providers";
import { conversationMembers, conversations } from "../database/schema";

@Injectable()
export class ConversationsRepository {
  constructor(@Inject(DB) private readonly db: Database) {}

  async create(
    ownerId: string,
    payload: typeof conversations.$inferInsert,
    memberIds: string[],
  ) {
    return this.db.transaction(async (tx) => {
      const [conversation] = await tx
        .insert(conversations)
        .values({ ...payload, ownerId })
        .returning();
      const uniqueMembers = Array.from(new Set([ownerId, ...memberIds]));
      await tx.insert(conversationMembers).values(
        uniqueMembers.map((userId) => ({
          conversationId: conversation.id,
          userId,
          role: userId === ownerId ? "owner" : ("member" as any),
        })),
      );
      return conversation;
    });
  }

  async listForUser(userId: string, limit = 30) {
    const memberships = await this.db
      .select({ conversationId: conversationMembers.conversationId })
      .from(conversationMembers)
      .where(
        and(
          eq(conversationMembers.userId, userId),
          isNull(conversationMembers.leftAt),
        ),
      )
      .limit(limit);

    const ids = memberships.map((m) => m.conversationId);
    if (!ids.length) return [];

    return this.db
      .select()
      .from(conversations)
      .where(
        and(inArray(conversations.id, ids), isNull(conversations.deletedAt)),
      )
      .orderBy(desc(conversations.updatedAt));
  }

  findById(id: string) {
    return this.db.query.conversations.findFirst({
      where: eq(conversations.id, id),
    });
  }

  async update(
    id: string,
    payload: Partial<typeof conversations.$inferInsert>,
  ) {
    const [updated] = await this.db
      .update(conversations)
      .set({ ...payload, updatedAt: new Date() })
      .where(eq(conversations.id, id))
      .returning();
    return updated;
  }

  async softDelete(id: string) {
    const [updated] = await this.db
      .update(conversations)
      .set({ deletedAt: new Date(), updatedAt: new Date() })
      .where(eq(conversations.id, id))
      .returning();
    return updated;
  }

  async isMember(conversationId: string, userId: string) {
    const member = await this.db.query.conversationMembers.findFirst({
      where: and(
        eq(conversationMembers.conversationId, conversationId),
        eq(conversationMembers.userId, userId),
        isNull(conversationMembers.leftAt),
      ),
    });
    return Boolean(member);
  }
}
