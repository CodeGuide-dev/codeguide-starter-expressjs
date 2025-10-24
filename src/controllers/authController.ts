import { Response } from 'express';
import { AuthenticatedRequest } from '@/middleware/auth';
import { fromNodeHeaders } from 'better-auth/node';
import { auth } from '@/config/auth';
import { sendSuccess, sendError } from '@/utils/response';

export const getCurrentSession = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session) {
      sendError(res, 'No active session found', 401);
      return;
    }

    sendSuccess(res, session, 'Session retrieved successfully');
  } catch (error) {
    sendError(res, error instanceof Error ? error.message : 'Failed to retrieve session', 500);
  }
};

export const signOutUser = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    await auth.api.signOut({
      headers: fromNodeHeaders(req.headers),
    });

    sendSuccess(res, null, 'Signed out successfully');
  } catch (error) {
    sendError(res, error instanceof Error ? error.message : 'Failed to sign out', 500);
  }
};