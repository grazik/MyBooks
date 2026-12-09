import type { TestProject } from 'vitest/node';
import { PostgreSqlContainer } from '@testcontainers/postgresql';

export const setup = async (project: TestProject) => {
  const postgresContainer = await new PostgreSqlContainer('postgres:18').start();

  project.provide('databaseUrl', postgresContainer.getConnectionUri());

  return async () => {
    await postgresContainer.stop();
  };
};

declare module 'vitest' {
  export interface ProvidedContext {
    databaseUrl: string;
  }
}
