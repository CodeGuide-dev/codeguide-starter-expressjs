import { Request } from 'express';

// Extend Express Request type for authentication
export interface AuthenticatedRequest extends Request {
  user?: {
    id: number;
    email: string;
    name: string;
    role: 'user' | 'admin';
    status: 'active' | 'inactive' | 'suspended';
    emailVerified: boolean;
    image?: string;
    createdAt: string;
    updatedAt: string;
  };
  session?: {
    id: number;
    userId: number;
    token: string;
    expiresAt: string;
    createdAt: string;
    updatedAt: string;
  };
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
  pagination?: PaginationInfo;
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// User types
export interface CreateUserDto {
  email: string;
  name: string;
  password: string;
  role?: 'user' | 'admin';
}

export interface UpdateUserDto {
  name?: string;
  email?: string;
  role?: 'user' | 'admin';
  status?: 'active' | 'inactive' | 'suspended';
  image?: string;
}

export interface UserFilters {
  search?: string;
  role?: 'user' | 'admin';
  status?: 'active' | 'inactive' | 'suspended';
}

// Environment variables
export interface EnvConfig {
  PORT: number;
  NODE_ENV: 'development' | 'production' | 'test';
  DATABASE_URL: string;
  BETTER_AUTH_SECRET: string;
  BETTER_AUTH_URL: string;
  GITHUB_CLIENT_ID?: string;
  GITHUB_CLIENT_SECRET?: string;
  CORS_ORIGIN: string;
  LOG_LEVEL: 'error' | 'warn' | 'info' | 'debug';
}

// Error types
export interface AppError extends Error {
  statusCode?: number;
  isOperational?: boolean;
}

// Database query options
export interface QueryOptions {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Health check response
export interface HealthCheckResponse {
  status: 'OK' | 'ERROR';
  timestamp: string;
  uptime: number;
  environment: string;
  database?: {
    status: 'connected' | 'disconnected';
    responseTime?: number;
  };
}

// Session information
export interface SessionInfo {
  user: {
    id: number;
    email: string;
    name: string;
    role: string;
    status: string;
    emailVerified: boolean;
    image?: string;
  };
  session: {
    id: number;
    userId: number;
    token: string;
    expiresAt: string;
  };
}