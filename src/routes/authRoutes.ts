import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { getCurrentSession, signOutUser } from '@/controllers/authController';

export const authRoutes = Router();

/**
 * GET /api/auth/session
 * @summary Get current user session information
 * @security BearerAuth
 * @tags Authentication
 * @return {SuccessResponse<SessionInfo>} 200 - Session information retrieved successfully
 * @return {ErrorResponse} 401 - Unauthorized
 * @return {ErrorResponse} 500 - Internal server error
 */
authRoutes.get('/session', authMiddleware, getCurrentSession);

/**
 * POST /api/auth/signout
 * @summary Sign out current user
 * @security BearerAuth
 * @tags Authentication
 * @return {SuccessResponse} 200 - User signed out successfully
 * @return {ErrorResponse} 401 - Unauthorized
 * @return {ErrorResponse} 500 - Internal server error
 */
authRoutes.post('/signout', authMiddleware, signOutUser);