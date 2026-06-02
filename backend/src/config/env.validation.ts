import { z } from 'zod';

export const envValidationSchema = {
  validate(config: Record<string, unknown>) {
    return z
      .object({
        NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
        PORT: z.coerce.number().default(4000),
        DATABASE_URL: z.string().min(1),
        REDIS_URL: z.string().min(1),
        JWT_ACCESS_SECRET: z.string().min(16),
        JWT_REFRESH_SECRET: z.string().min(16),
        JWT_ACCESS_EXPIRES_IN: z.string().default('15m'),
        JWT_REFRESH_EXPIRES_IN: z.string().default('30d'),
        CORS_ORIGIN: z.string().default('*'),
      })
      .passthrough()
      .parse(config);
  },
};
