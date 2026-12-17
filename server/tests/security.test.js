import { describe, expect, it } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';

describe('Phase 9 Security & Sanitization', () => {
  it('strips NoSQL operator keys from request body and query', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: { $ne: '' },
        password: { $gt: '' },
      });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('sets security headers via Helmet', async () => {
    const res = await request(app).get('/api/health');
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-frame-options']).toBeTruthy();
  });
});
