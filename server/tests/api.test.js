const request = require('supertest');
const app = require('../src/app');
const { signToken } = require('../src/utils/jwt');

describe('Campus Lost & Found 2.0 API & Security Tests', () => {
  const studentToken = signToken({ id: 1, role: 'student', regNo: '720724110026' });

  test('GET /api/health returns 200 OK', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.status).toBe('ok');
  });

  test('GET /api/claims without token returns 401 Unauthorized', async () => {
    const res = await request(app).get('/api/claims');
    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
  });

  test('POST /api/auth/register with invalid payload returns 400 Bad Request', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'A',
      email: 'not-an-email',
      password: '123',
    });
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/Validation failed/i);
  });

  test('PATCH /api/claims/1/review with Student JWT returns 403 Forbidden (RBAC)', async () => {
    const res = await request(app)
      .patch('/api/claims/1/review')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({ status: 'approved' });
    expect(res.statusCode).toBe(403);
    expect(res.body.success).toBe(false);
  });

  test('GET /api/admin/students with Student JWT returns 403 Forbidden (RBAC)', async () => {
    const res = await request(app)
      .get('/api/admin/students')
      .set('Authorization', `Bearer ${studentToken}`);
    expect(res.statusCode).toBe(403);
  });

  test('GET /api/nonexistent returns 404 Not Found', async () => {
    const res = await request(app).get('/api/nonexistent');
    expect(res.statusCode).toBe(404);
  });
});
