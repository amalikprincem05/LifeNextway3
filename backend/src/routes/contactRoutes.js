const express = require('express');
const { body } = require('express-validator');
const { submitContact } = require('../controllers/contactController');
const { formLimiter } = require('../middleware/rateLimiter');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

router.post(
  '/',
  formLimiter,
  [
    body('fullName').trim().notEmpty().withMessage('Full name is required').isLength({ max: 120 }),
    body('email').isEmail().withMessage('Valid email address is required'),
    body('subject').trim().notEmpty().withMessage('Subject is required').isLength({ max: 200 }),
    body('message').trim().notEmpty().withMessage('Message is required').isLength({ min: 10, max: 4000 }),
  ],
  validateRequest,
  submitContact
);

module.exports = router;
