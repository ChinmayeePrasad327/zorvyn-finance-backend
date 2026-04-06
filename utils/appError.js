/**
 * Utility class for structured error handling.
 * Extends the native Error class with properties useful for API error responses.
 */
class AppError extends Error {
  /**
   * @param {string} message - Human-readable error message.
   * @param {number} statusCode - HTTP status code (e.g., 400, 404).
   */
  constructor(message, statusCode) {
    super(message);

    this.statusCode = statusCode;
    // Identifies whether it's a 4xx client error (fail) or 5xx server error (error)
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    
    // Flag to differentiate operational errors from programming/unknown errors
    this.isOperational = true;

    // Capture the stack trace but exclude the constructor call from it
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
