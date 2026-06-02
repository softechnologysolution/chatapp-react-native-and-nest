import { Inject, Injectable } from '@nestjs/common';
import { and, eq, or } from 'drizzle-orm';
import { DB, Database } from '../database/database.providers';
import { userDevices, users, userSessions } from '../database/schema';

@Injectable()
export class AuthRepository {
  constructor(@Inject(DB) private readonly db: Database) {}

  findUserByIdentifier(identifier: string) {
    return this.db.query.users.findFirst({
      where: or(eq(users.email, identifier), eq(users.username, identifier), eq(users.phone, identifier)),
    });
  }

  findUserById(id: string) {
    return this.db.query.users.findFirst({ where: eq(users.id, id) });
  }

  async createUser(payload: typeof users.$inferInsert) {
    const [created] = await this.db.insert(users).values(payload).returning();
    return created;
  }

  async createDevice(payload: typeof userDevices.$inferInsert) {
    const [created] = await this.db.insert(userDevices).values(payload).returning();
    return created;
  }

  async createSession(payload: typeof userSessions.$inferInsert) {
    const [created] = await this.db.insert(userSessions).values(payload).returning();
    return created;
  }

  findSession(sessionId: string) {
    return this.db.query.userSessions.findFirst({ where: eq(userSessions.id, sessionId) });
  }

  async rotateSession(sessionId: string, refreshTokenHash: string, expiresAt: Date) {
    const [updated] = await this.db
      .update(userSessions)
      .set({ refreshToken: refreshTokenHash, expiresAt })
      .where(eq(userSessions.id, sessionId))
      .returning();
    return updated;
  }

  async deleteSession(sessionId: string, userId: string) {
    await this.db.delete(userSessions).where(and(eq(userSessions.id, sessionId), eq(userSessions.userId, userId)));
  }

  async deleteAllSessions(userId: string) {
    await this.db.delete(userSessions).where(eq(userSessions.userId, userId));
  }
}
