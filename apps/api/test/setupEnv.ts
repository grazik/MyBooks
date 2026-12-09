import { inject } from 'vitest';

const databaseUrl = inject('databaseUrl');

if (!databaseUrl) {
  throw new Error("e2e setup didn't provide a database URL, run via the e2e project");
}

process.env.DATABASE_URL = databaseUrl;
