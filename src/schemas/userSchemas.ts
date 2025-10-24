import Joi from 'joi';

export const userSchemas = {
  create: Joi.object({
    body: Joi.object({
      email: Joi.string().email().required(),
      name: Joi.string().min(2).max(255).required(),
      password: Joi.string().min(8).pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/).required()
        .messages({
          'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
        }),
      role: Joi.string().valid('user', 'admin').default('user'),
    }),
  }),

  update: Joi.object({
    body: Joi.object({
      name: Joi.string().min(2).max(255).optional(),
      email: Joi.string().email().optional(),
      role: Joi.string().valid('user', 'admin').optional(),
      status: Joi.string().valid('active', 'inactive', 'suspended').optional(),
      image: Joi.string().uri().optional(),
    }).min(1),
    params: Joi.object({
      id: Joi.number().integer().positive().required(),
    }),
  }),

  getOne: Joi.object({
    params: Joi.object({
      id: Joi.number().integer().positive().required(),
    }),
  }),

  getAll: Joi.object({
    query: Joi.object({
      page: Joi.number().integer().min(1).default(1),
      limit: Joi.number().integer().min(1).max(100).default(10),
      search: Joi.string().max(255).optional(),
      role: Joi.string().valid('user', 'admin').optional(),
      status: Joi.string().valid('active', 'inactive', 'suspended').optional(),
      sortBy: Joi.string().valid('id', 'name', 'email', 'createdAt', 'updatedAt').default('createdAt'),
      sortOrder: Joi.string().valid('asc', 'desc').default('desc'),
    }),
  }),
};