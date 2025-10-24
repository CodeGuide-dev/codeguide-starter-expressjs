import request from 'supertest';
import app from '../src/app';

describe('Authentication Endpoints', () => {
  describe('Better Auth Routes', () => {
    it('should handle sign up requests', async () => {
      const userData = {
        email: 'test@example.com',
        password: 'TestPassword123!',
        name: 'Test User'
      };

      const response = await request(app)
        .post('/api/auth/sign-up')
        .send(userData)
        .expect(200);

      expect(response.body).toHaveProperty('user');
      expect(response.body.user).toHaveProperty('email', userData.email);
    });

    it('should handle sign in requests', async () => {
      const credentials = {
        email: 'test@example.com',
        password: 'TestPassword123!'
      };

      const response = await request(app)
        .post('/api/auth/sign-in')
        .send(credentials)
        .expect(200);

      expect(response.body).toHaveProperty('user');
      expect(response.body).toHaveProperty('session');
    });

    it('should reject invalid credentials', async () => {
      const invalidCredentials = {
        email: 'invalid@example.com',
        password: 'wrongpassword'
      };

      const response = await request(app)
        .post('/api/auth/sign-in')
        .send(invalidCredentials)
        .expect(400);

      expect(response.body).toHaveProperty('success', false);
    });
  });

  describe('Protected Auth Routes', () => {
    it('should require authentication for session endpoint', async () => {
      const response = await request(app)
        .get('/api/auth/session')
        .expect(401);

      expect(response.body).toHaveProperty('success', false);
    });
  });
});