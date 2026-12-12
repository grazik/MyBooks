import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['src/**/*.spec.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'e2e',
          include: ['test/**/*.e2e-spec.ts'],
          globalSetup: './test/globalSetup.ts',
          setupFiles: ['./test/setupEnv.ts'],
          env: { NODE_ENV: 'test' },
          fileParallelism: false,
        },
      },
    ],
  },
});
