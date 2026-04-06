const { z } = require('zod');

/**
 * Validation schema for user registration
 */
const registerSchema = z.object({
  body: z.object({
    name: z.string({
      required_error: 'Name is required',
    }).min(1, 'Name cannot be empty').max(50, 'Name cannot exceed 50 characters'),
    
    email: z.string({
      required_error: 'Email is required',
    }).email('Invalid email address'),
    
    password: z.string({
      required_error: 'Password is required',
    }).min(6, 'Password must be at least 6 characters long'),
    
    role: z.enum(['Viewer', 'Analyst', 'Admin']).optional()
  }),
});

/**
 * Validation schema for user login
 */
const loginSchema = z.object({
  body: z.object({
    email: z.string({
      required_error: 'Email is required',
    }).email('Invalid email address'),
    
    password: z.string({
      required_error: 'Password is required',
    }),
  }),
});

/**
 * Validation schema for creating/updating financial records
 */
const recordSchema = z.object({
  body: z.object({
    amount: z.number({
      required_error: 'Amount is required',
      invalid_type_error: 'Amount must be a number'
    }).min(0, 'Amount cannot be negative'),
    
    type: z.enum(['Income', 'Expense'], {
      required_error: 'Type is required (Income or Expense)'
    }),
    
    category: z.string({
      required_error: 'Category is required',
    }).min(1, 'Category cannot be empty'),
    
    date: z.string().datetime({ message: 'Invalid datetime string! Must be UTC.' }).optional()
      .or(z.date().optional()),
      
    notes: z.string().max(500, 'Notes cannot exceed 500 characters').optional()
  })
});

/**
 * Validation schema for query parameters on the records filter
 */
const queryFilterSchema = z.object({
  query: z.object({
    type: z.enum(['Income', 'Expense']).optional(),
    category: z.string().optional(),
    search: z.string().optional(),
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
    page: z.string().regex(/^\d+$/).optional().transform(Number),
    limit: z.string().regex(/^\d+$/).optional().transform(Number)
  }).passthrough()
});

module.exports = {
  registerSchema,
  loginSchema,
  recordSchema,
  queryFilterSchema
};
