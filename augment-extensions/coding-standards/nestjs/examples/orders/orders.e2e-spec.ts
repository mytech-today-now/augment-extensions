import { ValidationPipe, type INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../app.module.js';

describe('Orders HTTP feature', () => {
  let app: INestApplication | undefined;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }));
    await app.init();
  });

  afterAll(async () => {
    await app?.close();
  });

  it('creates an order through the validated route and provider', async () => {
    if (!app) throw new Error('Nest test application was not initialized');

    const response = await request(app.getHttpServer())
      .post('/orders')
      .send({ customerId: 'f8b78bd2-c201-4f44-8bd9-1b51d8ac2279', quantity: 2 })
      .expect(201);

    expect(response.body).toMatchObject({
      customerId: 'f8b78bd2-c201-4f44-8bd9-1b51d8ac2279',
      quantity: 2,
    });
    expect(response.body.id).toEqual(expect.any(String));
  });

  it('rejects invalid and unknown request fields before calling the provider', async () => {
    if (!app) throw new Error('Nest test application was not initialized');

    await request(app.getHttpServer())
      .post('/orders')
      .send({ customerId: 'not-a-uuid', quantity: 0, admin: true })
      .expect(400);
  });
});
