import { truncateDB } from './helpers.js';
import type { INestApplication } from '@nestjs/common';
import type { App } from 'supertest/types.js';
import { Test, type TestingModule } from '@nestjs/testing';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/configureApp.js';
import { PrismaService } from '../src/database/prisma.service.js';
import request from 'supertest';

describe('Book', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterAll(async () => {
    await app?.close();
  });

  beforeEach(async () => {
    await truncateDB(app);
  });

  it('returns books ordered by title', async () => {
    const prisma = app.get(PrismaService);

    const query = /* GraphQL */ `
      query Books {
        books {
          id
          title
          createdAt
        }
      }
    `;
    const zorba = await prisma.book.create({ data: { title: 'Zorba the Greek' } });
    const anna = await prisma.book.create({ data: { title: 'Anna Karenina' } });

    const res = await request(app.getHttpServer()).post('/api/graphql').send({ query });
    const body: unknown = res.body;

    expect(res.status).toBe(200);
    expect(body).toStrictEqual({
      data: {
        books: [
          { id: anna.id, title: anna.title, createdAt: anna.createdAt.toISOString() },
          { id: zorba.id, title: zorba.title, createdAt: zorba.createdAt.toISOString() },
        ],
      },
    });
  });
});
