import type { TestProject } from 'vitest/node';
import { PostgreSqlContainer } from '@testcontainers/postgresql';
import { execFileSync } from 'node:child_process';

export const setup = async (project: TestProject) => {
  const postgresContainer = await new PostgreSqlContainer('postgres:18').start();

  try {
    const connectionUrl = postgresContainer.getConnectionUri();

    if (!connectionUrl) {
      throw new Error('Connection url to container not set up');
    }

    execFileSync('pnpm', ['--filter', '@mybooks/database', 'run', 'migrate:deploy'], {
      env: { ...process.env, DATABASE_URL: connectionUrl }, // must be set, otherwise prisma default to .env file
      timeout: 60_000,
      stdio: 'inherit',
    });

    project.provide('databaseUrl', connectionUrl);
  } catch (e) {
    await postgresContainer.stop();
    throw e;
  }

  return async () => {
    await postgresContainer.stop();
  };
};

declare module 'vitest' {
  export interface ProvidedContext {
    databaseUrl: string;
  }
}
