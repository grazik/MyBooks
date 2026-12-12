import type { INestApplication } from '@nestjs/common';

export const configureApp = (app: INestApplication) => {
  app.setGlobalPrefix('api');
};
