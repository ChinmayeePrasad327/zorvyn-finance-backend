/**
 * Generic Validation Middleware using Zod.
 * Validates req.body, req.query, and req.params against the provided schema.
 * 
 * @param {import('zod').AnyZodObject} schema 
 * @returns Express Middleware
 */
const validate = (schema) => async (req, res, next) => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      return next();
    } catch (error) {
      // Extract deeply nested Zod error messages and format them
      const errorMap = error.flatten().fieldErrors;
      const bodyErrors = errorMap.body ? errorMap.body : undefined;
      // Convert to a readable string or object
      
      const messages = [];
      if (error.errors && error.errors.length > 0) {
          error.errors.forEach(err => messages.push(`${err.path.join('.')}: ${err.message}`));
      }

      return res.status(400).json({
        status: 'fail',
        message: 'Validation failed',
        errors: messages
      });
    }
  };
  
module.exports = validate;
