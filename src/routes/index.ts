import { Router } from 'express';
import { userRoutes } from './userRoutes';
import { authRoutes } from './authRoutes';

export const apiRouter = Router();

// Mount user routes
apiRouter.use('/users', userRoutes);

// Mount auth routes (for protected endpoints)
apiRouter.use('/auth', authRoutes);

// API version info
apiRouter.get('/', (req, res) => {
  res.json({
    message: 'CodeGuide Starter API v1.0.0',
    endpoints: {
      users: '/api/users',
      auth: '/api/auth',
      health: '/health',
    },
  });
});