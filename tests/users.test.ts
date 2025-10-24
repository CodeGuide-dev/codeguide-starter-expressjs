import request from 'supertest';
import app from '../src/app';

describe('User Endpoints', () => {
  describe('GET /api/users', () => {
    it('should return paginated users', async () => {
      const response = await request(app)
        .get('/api/users')
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('pagination');
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should accept pagination parameters', async () => {
      const response = await request(app)
        .get('/api/users?page=1&limit=5')
        .expect(200);

      expect(response.body.pagination).toHaveProperty('page', 1);
      expect(response.body.pagination).toHaveProperty('limit', 5);
    });

    it('should accept search parameters', async () => {
      const response = await request(app)
        .get('/api/users?search=test')
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
    });
  });

  describe('GET /api/users/:id', () => {
    it('should require authentication', async () => {
      const response = await request(app)
        .get('/api/users/1')
        .expect(401);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('error');
    });
  });

  describe('Protected Routes', () => {
    it('should protect user detail routes', async () => {
      const response = await request(app)
        .get('/api/users/1')
        .expect(401);

      expect(response.body).toHaveProperty('success', false);
    });

    it('should protect user update routes', async () => {
      const response = await request(app)
        .put('/api/users/1')
        .send({ name: 'Updated Name' })
        .expect(401);

      expect(response.body).toHaveProperty('success', false);
    });

    it('should protect user deletion routes', async () => {
      const response = await request(app)
        .delete('/api/users/1')
        .expect(401);

      expect(response.body).toHaveProperty('success', false);
    });
  });
});