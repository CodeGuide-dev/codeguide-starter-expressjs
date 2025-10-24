import { Router } from 'express';
import { authMiddleware } from '@/middleware/auth';
import { validateRequest } from '@/middleware/validation';
import { userSchemas } from '@/schemas/userSchemas';
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getCurrentUser,
} from '@/controllers/userController';

export const userRoutes = Router();

/**
 * GET /api/users
 * @summary Get all users with pagination and filtering
 * @tags Users
 * @param {number} page.query - Page number (default: 1)
 * @param {number} limit.query - Items per page, max 100 (default: 10)
 * @param {string} search.query - Search term to filter users by name or email
 * @param {string} role.query - Filter by role (user or admin)
 * @param {string} status.query - Filter by status (active, inactive, suspended)
 * @param {string} sortBy.query - Sort field (id, name, email, createdAt, updatedAt)
 * @param {string} sortOrder.query - Sort order (asc or desc)
 * @return {PaginatedResponse} 200 - Users retrieved successfully
 * @return {ErrorResponse} 400 - Bad request
 * @return {ErrorResponse} 500 - Internal server error
 */
userRoutes.get('/', getAllUsers);

/**
 * GET /api/users/me
 * @summary Get current authenticated user information
 * @security BearerAuth
 * @tags Users
 * @return {SuccessResponse<User>} 200 - Current user information
 * @return {ErrorResponse} 401 - Unauthorized
 * @return {ErrorResponse} 500 - Internal server error
 */
userRoutes.get('/me', authMiddleware, getCurrentUser);

/**
 * GET /api/users/{id}
 * @summary Get user by ID
 * @security BearerAuth
 * @tags Users
 * @param {number} id.path.required - User ID
 * @return {SuccessResponse<User>} 200 - User retrieved successfully
 * @return {ErrorResponse} 401 - Unauthorized
 * @return {ErrorResponse} 403 - Forbidden
 * @return {ErrorResponse} 404 - User not found
 * @return {ErrorResponse} 500 - Internal server error
 */
userRoutes.get('/:id', authMiddleware, getUserById);

/**
 * PUT /api/users/{id}
 * @summary Update user by ID
 * @security BearerAuth
 * @tags Users
 * @param {number} id.path.required - User ID
 * @param {UpdateUserRequest} request.body.required - User update data
 * @return {SuccessResponse<User>} 200 - User updated successfully
 * @return {ErrorResponse} 400 - Bad request
 * @return {ErrorResponse} 401 - Unauthorized
 * @return {ErrorResponse} 403 - Forbidden
 * @return {ErrorResponse} 404 - User not found
 * @return {ErrorResponse} 500 - Internal server error
 */
userRoutes.put('/:id', authMiddleware, validateRequest(userSchemas.update), updateUser);

/**
 * DELETE /api/users/{id}
 * @summary Delete user by ID
 * @security BearerAuth
 * @tags Users
 * @param {number} id.path.required - User ID
 * @return {SuccessResponse} 200 - User deleted successfully
 * @return {ErrorResponse} 401 - Unauthorized
 * @return {ErrorResponse} 403 - Forbidden
 * @return {ErrorResponse} 404 - User not found
 * @return {ErrorResponse} 500 - Internal server error
 */
userRoutes.delete('/:id', authMiddleware, deleteUser);