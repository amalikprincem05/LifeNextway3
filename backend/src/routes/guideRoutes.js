const express = require('express');
const { getGuides, getGuideBySlug, createGuide } = require('../controllers/guideController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getGuides);
router.get('/:slug', getGuideBySlug);
router.post('/', protect, authorize('admin', 'editor'), createGuide);

module.exports = router;
