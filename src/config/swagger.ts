import express from 'express';
import expressJSDocSwagger from 'express-jsdoc-swagger';

/**
 * @typedef {object} User
 * @property {number} id - User ID
 * @property {string} email - User email address
 * @property {string} name - User full name
 * @property {string} role - User role (user or admin)
 * @property {string} status - User status (active, inactive, suspended)
 * @property {string} image - User profile image URL
 * @property {string} createdAt - User creation timestamp
 * @property {string} updatedAt - User last update timestamp
 */

/**
 * @typedef {object} ErrorResponse
 * @property {string} message - Error message
 * @property {number} status - HTTP status code
 */

/**
 * @typedef {object} SuccessResponse
 * @property {boolean} success - Success flag
 * @property {object} data - Response data
 */

/**
 * @typedef {object} PaginatedResponse
 * @property {Array<User>} data - Array of users
 * @property {object} pagination - Pagination information
 * @property {number} pagination.page - Current page number
 * @property {number} pagination.limit - Items per page
 * @property {number} pagination.total - Total number of items
 * @property {number} pagination.totalPages - Total number of pages
 */

/**
 * @typedef {object} HealthCheck
 * @property {string} status - Health status
 * @property {string} timestamp - Current timestamp
 * @property {number} uptime - Server uptime in seconds
 * @property {string} environment - Current environment
 */

/**
 * @typedef {object} ApiInfo
 * @property {string} message - API message
 * @property {string} version - API version
 * @property {string} documentation - Documentation URL
 * @property {object} endpoints - Available endpoints
 * @property {string} endpoints.auth - Auth endpoints
 * @property {string} endpoints.users - User endpoints
 * @property {string} endpoints.health - Health endpoint
 */

/**
 * @typedef {object} SessionInfo
 * @property {boolean} authenticated - Authentication status
 * @property {User} user - User information
 * @property {string} sessionId - Session ID
 * @property {string} expiresAt - Session expiration time
 */

export const swaggerOptions = {
  info: {
    version: '1.0.0',
    title: 'CodeGuide Starter Express.js API',
    description: 'A production-ready Express.js starter kit with TypeScript, Drizzle ORM, Better Auth, and Docker',
    license: {
      name: 'MIT',
      url: 'https://opensource.org/licenses/MIT',
    },
    contact: {
      name: 'CodeGuide',
      email: 'support@codeguide.dev',
    },
  },
  security: {
    BearerAuth: {
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
    },
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Development server',
    },
    {
      url: 'https://your-production-url.com',
      description: 'Production server',
    },
  ],
  baseDir: __dirname,
  filesPattern: ['./**/*.ts', './**/*.js'],
  swaggerUIPath: '/api-docs',
  exposeSwaggerUI: true,
  exposeApiDocs: true,
  apiDocsPath: '/v3/api-docs',
  notRequiredAsNullable: false,
  swaggerUiOptions: {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'CodeGuide API Documentation',
  },
  multiple: true,
};

/**
 * Initialize Swagger documentation (development only)
 * @param {express.Application} app - Express application instance
 * @returns {object | null} Swagger instance or null if not in development
 */
export const initializeSwagger = (app: express.Application) => {
  // Only enable Swagger documentation in development mode
  if (process.env['NODE_ENV'] !== 'development') {
    return null;
  }

  return expressJSDocSwagger(app)(swaggerOptions);
};

export default initializeSwagger;