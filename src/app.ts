import 'dotenv/config';
import express from 'express';
import compression from 'compression';
import { toNodeHandler } from 'better-auth/node';
import { auth } from '@/config/auth';
import { initializeSwagger } from '@/config/swagger';
import { corsMiddleware } from '@/middleware/cors';
import { helmetMiddleware, rateLimitMiddleware } from '@/middleware/security';
import { requestLogger } from '@/middleware/logger';
import { errorHandler, notFound } from '@/middleware/errorHandler';
import { apiRouter } from '@/routes';

const app = express();
const PORT = process.env['PORT'] || 3000;

// Initialize Swagger documentation (development only)
const swaggerInstance = initializeSwagger(app);

// Security middleware
app.use(helmetMiddleware);

// CORS middleware
app.use(corsMiddleware);

// Compression middleware
app.use(compression());

// Body parsing middleware (placed AFTER auth handler to avoid conflicts)
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging
app.use(requestLogger);

// Rate limiting
app.use(rateLimitMiddleware);

// Better Auth handler - MUST be mounted before express.json()
app.all('/api/auth/*', toNodeHandler(auth));

/**
 * GET /health
 * @summary Health check endpoint
 * @tags Health
 * @return {HealthCheck} 200 - Service is healthy
 * @return {ErrorResponse} 503 - Service is unhealthy
 */
app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env['NODE_ENV'] || 'development',
  });
});

/**
 * GET /api
 * @summary API information and available endpoints
 * @tags General
 * @return {ApiInfo} 200 - API information
 */
app.get('/api', (_req, res) => {
  res.json({
    message: 'CodeGuide Starter Express.js API',
    version: '1.0.0',
    documentation: '/api-docs',
    endpoints: {
      auth: '/api/auth/*',
      users: '/api/users',
      health: '/health',
    },
  });
});

// API routes
app.use('/api', apiRouter);

// Handle 404 errors
app.use(notFound);

// Global error handler
app.use(errorHandler);

// Start server
if (process.env['NODE_ENV'] !== 'test') {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📍 Environment: ${process.env['NODE_ENV'] || 'development'}`);
    console.log(`🔗 Health check: http://localhost:${PORT}/health`);
    console.log(`📚 API info: http://localhost:${PORT}/api`);

    // Only show documentation URLs in development mode
    if (process.env['NODE_ENV'] === 'development') {
      console.log(`📖 API Documentation: http://localhost:${PORT}/api-docs`);
      console.log(`📋 OpenAPI Spec: http://localhost:${PORT}/v3/api-docs`);
    }
  });
}

export default app;