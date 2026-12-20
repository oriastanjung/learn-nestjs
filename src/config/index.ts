process.loadEnvFile();
import { z } from 'zod';

const env = z
  .object({
    APP_NAME: z.string(),
    NODE_ENV: z
      .enum(['development', 'production', 'test'])
      .default('development'),
    PORT: z.coerce.number().int().default(3000),
    DATABASE_URL: z.url(),
    ALLOWED_ORIGINS: z.string().transform((value) =>
      value
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean),
    ),
    JWT_SECRET: z.string().min(32),
  })
  .parse(process.env);

export const APP_NAME = env.APP_NAME;
export const PORT = env.PORT;
export const PREFIX_API_PATH = 'api';
export const IS_PRODUCTION = env.NODE_ENV === 'production';
export const DATABASE_URL = env.DATABASE_URL;
export const ALLOWED_ORIGINS = env.ALLOWED_ORIGINS;
export const JWT_SECRET = env.JWT_SECRET;
