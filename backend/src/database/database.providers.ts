import { ConfigService } from '@nestjs/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

export const DB = Symbol('DB');
export const PG_POOL = Symbol('PG_POOL');

export const databaseProviders = [
  {
    provide: PG_POOL,
    inject: [ConfigService],
    useFactory: (config: ConfigService) => {
      return new Pool({
        connectionString: config.getOrThrow<string>('DATABASE_URL'),
        max: 30,
        idleTimeoutMillis: 30_000,
        connectionTimeoutMillis: 5_000,
      });
    },
  },
  {
    provide: DB,
    inject: [PG_POOL],
    useFactory: (pool: Pool) => drizzle(pool, { schema }),
  },
];

export type Database = ReturnType<typeof drizzle<typeof schema>>;
