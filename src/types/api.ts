/**
 * API response types for better documentation and type safety
 */

export interface User {
  id: number;
  email: string;
  name: string;
  role: 'user' | 'admin';
  status: 'active' | 'inactive' | 'suspended';
  image?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserRequest {
  email: string;
  name: string;
  password: string;
  role?: 'user' | 'admin';
}

export interface UpdateUserRequest {
  name?: string;
  email?: string;
  role?: 'user' | 'admin';
  status?: 'active' | 'inactive' | 'suspended';
  image?: string;
}

export interface ErrorResponse {
  message: string;
  status: number;
  details?: unknown;
}

export interface SuccessResponse<T = unknown> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T = User> {
  data: T[];
  pagination: PaginationParams;
}

export interface QueryParams {
  page?: number;
  limit?: number;
  search?: string;
  role?: 'user' | 'admin';
  status?: 'active' | 'inactive' | 'suspended';
  sortBy?: 'id' | 'name' | 'email' | 'createdAt' | 'updatedAt';
  sortOrder?: 'asc' | 'desc';
}

export interface HealthCheck {
  status: 'OK' | 'ERROR';
  timestamp: string;
  uptime: number;
  environment: 'development' | 'production' | 'test';
}

export interface ApiInfo {
  message: string;
  version: string;
  documentation: string;
  endpoints: {
    auth: string;
    users: string;
    health: string;
  };
}

export interface SessionInfo {
  authenticated: boolean;
  user?: User;
  sessionId?: string;
  expiresAt?: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data?: {
    user: User;
    session: {
      id: string;
      expiresAt: string;
    };
  };
}

export interface LogoutResponse {
  success: boolean;
  message: string;
}

// API endpoint paths
export const API_PATHS = {
  AUTH: {
    LOGIN: '/api/auth/sign-in',
    LOGOUT: '/api/auth/signout',
    SESSION: '/api/auth/session',
    SIGN_UP: '/api/auth/sign-up',
  },
  USERS: {
    BASE: '/api/users',
    ME: '/api/users/me',
    BY_ID: '/api/users/:id',
  },
  HEALTH: '/health',
  API_INFO: '/api',
  DOCS: '/api-docs',
  OPENAPI_SPEC: '/v3/api-docs',
} as const;