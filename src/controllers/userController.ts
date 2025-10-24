import { Response } from 'express';
import { AuthenticatedRequest } from '@/middleware/auth';
import { userService } from '@/services/userService';
import { sendSuccess, sendError, sendPaginatedResponse } from '@/utils/response';

export const getAllUsers = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { page = 1, limit = 10, search, role, status, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

    const filters = {
      search: search as string,
      role: role as string,
      status: status as string,
    };

    const pagination = {
      page: parseInt(page as string),
      limit: parseInt(limit as string),
    };

    const sorting = {
      sortBy: sortBy as string,
      sortOrder: sortOrder as 'asc' | 'desc',
    };

    const result = await userService.getAllUsers(filters, pagination, sorting);

    sendPaginatedResponse(res, result.users, result.pagination, 'Users retrieved successfully');
  } catch (error) {
    sendError(res, error instanceof Error ? error.message : 'Failed to retrieve users', 500);
  }
};

export const getUserById = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const user = await userService.getUserById(parseInt(id));

    if (!user) {
      sendError(res, 'User not found', 404);
      return;
    }

    sendSuccess(res, user, 'User retrieved successfully');
  } catch (error) {
    sendError(res, error instanceof Error ? error.message : 'Failed to retrieve user', 500);
  }
};

export const getCurrentUser = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      sendError(res, 'User not authenticated', 401);
      return;
    }

    const user = await userService.getUserById(req.user.id);

    if (!user) {
      sendError(res, 'User not found', 404);
      return;
    }

    sendSuccess(res, user, 'Current user retrieved successfully');
  } catch (error) {
    sendError(res, error instanceof Error ? error.message : 'Failed to retrieve current user', 500);
  }
};

export const updateUser = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = parseInt(id);

    // Users can only update their own profile unless they're admin
    if (req.user?.role !== 'admin' && req.user?.id !== userId) {
      sendError(res, 'Forbidden: You can only update your own profile', 403);
      return;
    }

    const updatedUser = await userService.updateUser(userId, req.body);

    if (!updatedUser) {
      sendError(res, 'User not found', 404);
      return;
    }

    sendSuccess(res, updatedUser, 'User updated successfully');
  } catch (error) {
    sendError(res, error instanceof Error ? error.message : 'Failed to update user', 500);
  }
};

export const deleteUser = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = parseInt(id);

    // Only admins can delete users
    if (req.user?.role !== 'admin') {
      sendError(res, 'Forbidden: Admin access required', 403);
      return;
    }

    const deleted = await userService.deleteUser(userId);

    if (!deleted) {
      sendError(res, 'User not found', 404);
      return;
    }

    sendSuccess(res, null, 'User deleted successfully');
  } catch (error) {
    sendError(res, error instanceof Error ? error.message : 'Failed to delete user', 500);
  }
};