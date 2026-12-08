const express = require('express');
const { body } = require('express-validator');
const { subscribe, unsubscribe } = require('../controllers/newsletterController');
const { formLimiter } = require('../middleware/rateLimiter');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

router.post(
  '/subscribe',
  formLimiter,
  [
    body('email').isEmail().withMessage('Please enter a valid email address'),
    body('privacyConsent').isBoolean().custom((v) => v === true).withMessage('Privacy consent is required'),
  ],
  validateRequest,
  subscribe
);

router.post(
  '/unsubscribe',
  formLimiter,
  [body('email').isEmail().withMessage('Please enter a valid email address')],
  validateRequest,
  unsubscribe
);

module.exports = router;
