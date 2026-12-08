const express = require('express');
const { getProducts, trackAffiliateClick, createProduct } = require('../controllers/productController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getProducts);
router.post('/:id/click', trackAffiliateClick);
router.post('/', protect, authorize('admin', 'editor'), createProduct);

module.exports = router;
