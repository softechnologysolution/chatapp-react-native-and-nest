import { Inject, Injectable } from '@nestjs/common';
import { eq, ilike, or } from 'drizzle-orm';
import { DB, Database } from '../database/database.providers';
import { users } from '../database/schema';

@Injectable()
export class UsersRepository {
  constructor(@Inject(DB) private readonly db: Database) {}

  findById(id: string) {
    return this.db.query.users.findFirst({ where: eq(users.id, id) });
  }

  async update(id: string, payload: Partial<typeof users.$inferInsert>) {
    const [updated] = await this.db
      .update(users)
      .set({ ...payload, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return updated;
  }

  search(query: string, limit = 20) {
    return this.db
      .select({
        id: users.id,
        username: users.username,
        displayName: users.displayName,
        avatar: users.avatar,
        statusMessage: users.statusMessage,
        isOnline: users.isOnline,
      })
      .from(users)
      .where(or(ilike(users.username, `%${query}%`), ilike(users.displayName, `%${query}%`)))
      .limit(limit);
  }
}
