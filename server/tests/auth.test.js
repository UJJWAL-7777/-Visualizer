import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../src/app.js';
import env from '../src/config/env.js';
import User from '../src/models/User.js';
import Algorithm from '../src/models/Algorithm.js';
import { algorithmsSeed } from '../src/seeders/algorithmSeeder.js';

describe('AlgoVerse 3D Phase 1 API', () => {
  const testEmail = `test_${Date.now()}@algoverse.dev`;
  let authToken = '';

  beforeAll(async () => {
    const testUri = env.mongoUri.replace(/\/[^/]+$/, '/algoverse3d_test');
    await mongoose.connect(testUri, { serverSelectionTimeoutMS: 5000 });
    await User.deleteMany({ email: testEmail });
    await Algorithm.bulkWrite(
      algorithmsSeed.map((algo) => ({
        updateOne: {
          filter: { slug: algo.slug },
          update: { $set: algo },
          upsert: true,
        },
      }))
    );
  });

  afterAll(async () => {
    await User.deleteMany({ email: testEmail });
    await mongoose.disconnect();
  });

  it('GET /api/health returns healthy status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('ok');
  });

  it('POST /api/auth/register validates input and creates a user', async () => {
    const badRes = await request(app).post('/api/auth/register').send({
      name: 'A',
      email: 'bad-email',
      password: '123',
    });
    expect(badRes.status).toBe(400);
    expect(badRes.body.success).toBe(false);

    const res = await request(app).post('/api/auth/register').send({
      name: 'Ada Lovelace',
      email: testEmail,
      password: 'password123',
    });
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeTruthy();
    expect(res.body.data.user.email).toBe(testEmail);
    expect(res.body.data.user.password).toBeUndefined();
    authToken = res.body.data.token;
  });

  it('POST /api/auth/login authenticates valid credentials and rejects wrong password', async () => {
    const wrongRes = await request(app).post('/api/auth/login').send({
      email: testEmail,
      password: 'wrongpassword',
    });
    expect(wrongRes.status).toBe(401);

    const res = await request(app).post('/api/auth/login').send({
      email: testEmail,
      password: 'password123',
    });
    expect(res.status).toBe(200);
    expect(res.body.data.token).toBeTruthy();
  });

  it('GET /api/auth/me requires Bearer token and returns user profile', async () => {
    const unauth = await request(app).get('/api/auth/me');
    expect(unauth.status).toBe(401);

    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${authToken}`);
    expect(res.status).toBe(200);
    expect(res.body.data.user.email).toBe(testEmail);
  });

  it('GET /api/algorithms returns seeded algorithms and filters by category', async () => {
    const res = await request(app).get('/api/algorithms?category=Graphs');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThan(0);
    expect(res.body.data.every((a) => a.category === 'Graphs')).toBe(true);
  });
});
