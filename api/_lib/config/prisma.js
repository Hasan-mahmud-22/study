import { PrismaClient } from '@prisma/client';
import { env } from './env.js';

let prisma = null;

if (env.databaseUrl) {
  prisma = new PrismaClient();
} else {
  console.warn('[database] DATABASE_URL is not set; using in-memory storage. Attempts will not survive a restart.');
}

export { prisma };
