import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../src/app.js';
import env from '../src/config/env.js';
import User from '../src/models/User.js';
import Algorithm from '../src/models/Algorithm.js';
import UserProgress from '../src/models/UserProgress.js';
import Bookmark from '../src/models/Bookmark.js';
import LearningHistory from '../src/models/LearningHistory.js';
import { algorithmsSeed } from '../src/seeders/algorithmSeeder.js';

describe('AlgoVerse 3D Phase 8 Progress & Bookmarks API', () => {
  const testEmail = `phase8_${Date.now()}@algoverse.dev`;
  let token = '';
  let userId = null;

  beforeAll(async () => {
    const testUri = env.mongoUri.replace(/\/[^/]+$/, '/algoverse3d_test');
    await mongoose.connect(testUri, { serverSelectionTimeoutMS: 5000 });
    await Algorithm.bulkWrite(
      algorithmsSeed.map((algo) => ({
        updateOne: {
          filter: { slug: algo.slug },
          update: { $set: algo },
          upsert: true,
        },
      }))
    );

    const reg = await request(app).post('/api/auth/register').send({
      name: 'Phase8 Learner',
      email: testEmail,
      password: 'password123',
    });
    token = reg.body.data.token;
    userId = reg.body.data.user.id;
  });

  afterAll(async () => {
    if (userId) {
      await Promise.all([
        UserProgress.deleteMany({ userId }),
        Bookmark.deleteMany({ userId }),
        LearningHistory.deleteMany({ userId }),
        User.deleteMany({ _id: userId }),
      ]);
    }
    await mongoose.disconnect();
  });

  it('records algorithm progress, updates streak, and reflects in dashboard', async () => {
    const progRes = await request(app)
      .post('/api/user/progress')
      .set('Authorization', `Bearer ${token}`)
      .send({ slug: 'quick-sort', progressPercentage: 100, stepsViewed: 12 });

    expect(progRes.status).toBe(200);
    expect(progRes.body.data.progress.completionStatus).toBe('completed');

    const dashRes = await request(app)
      .get('/api/user/dashboard')
      .set('Authorization', `Bearer ${token}`);

    expect(dashRes.status).toBe(200);
    expect(dashRes.body.data.stats.completedCount).toBe(1);
    expect(dashRes.body.data.stats.currentStreak).toBeGreaterThanOrEqual(1);
    expect(dashRes.body.data.recentlyExplored.length).toBe(1);
  });

  it('adds and removes algorithm bookmarks', async () => {
    const addRes = await request(app)
      .post('/api/user/bookmarks/dijkstra')
      .set('Authorization', `Bearer ${token}`);
    expect(addRes.status).toBe(201);

    const dash1 = await request(app)
      .get('/api/user/dashboard')
      .set('Authorization', `Bearer ${token}`);
    expect(dash1.body.data.stats.bookmarksCount).toBe(1);

    const delRes = await request(app)
      .delete('/api/user/bookmarks/dijkstra')
      .set('Authorization', `Bearer ${token}`);
    expect(delRes.status).toBe(200);

    const dash2 = await request(app)
      .get('/api/user/dashboard')
      .set('Authorization', `Bearer ${token}`);
    expect(dash2.body.data.stats.bookmarksCount).toBe(0);
  });
});
