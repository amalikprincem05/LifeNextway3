const express = require('express');
const { globalSearch, trackEvent } = require('../controllers/searchAnalyticsController');

const router = express.Router();

router.get('/search', globalSearch);
router.post('/analytics/event', trackEvent);

module.exports = router;
