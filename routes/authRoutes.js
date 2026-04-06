const express = require('express');
const authController = require('../controllers/authController');
const validate = require('../middlewares/validateMiddleware');
const { registerSchema, loginSchema } = require('../validations/schemas');

const router = express.Router();

/**
 * @route POST /api/auth/register
 * @desc Registers a new user
 * @access Public
 */
router.post('/register', validate(registerSchema), authController.register);

/**
 * @route POST /api/auth/login
 * @desc Logs in a user
 * @access Public
 */
router.post('/login', validate(loginSchema), authController.login);

module.exports = router;
