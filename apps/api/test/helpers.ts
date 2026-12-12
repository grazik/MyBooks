import type { INestApplication } from '@nestjs/common';
import { PrismaService } from '../src/database/prisma.service.js';
import { inject } from 'vitest';

export const truncateDB = async (app: INestApplication) => {
  if (!process.env.DATABASE_URL || process.env.DATABASE_URL !== inject('databaseUrl')) {
    throw new Error('Truncate not run in e2e context. Please run with e2e project.');
  }
  const prismaService = app.get(PrismaService);

  const tables = await prismaService.$queryRaw<
    { tablename: string }[]
  >`SELECT tablename  FROM pg_tables WHERE schemaname = 'public' AND tablename <> '_prisma_migrations'`;

  if (!tables.length) {
    return;
  }

  await prismaService.$executeRawUnsafe(
    `TRUNCATE ${tables.map(({ tablename }) => `"${tablename}"`).join(', ')} CASCADE`,
  );
};
