const AffiliateProduct = require('../models/AffiliateProduct');
const ProductCategory = require('../models/ProductCategory');
const AffiliateClick = require('../models/AffiliateClick');
const { getDbStatus } = require('../config/db');
const { store, genId } = require('../utils/memoryStore');

const getProducts = async (req, res, next) => {
  try {
    const { category, search, featured, limit = 24 } = req.query;
    const limitNum = Math.min(100, Number(limit) || 24);

    if (!getDbStatus()) {
      let items = store.products.filter((p) => p.isActive !== false);
      if (category && category !== 'all') {
        items = items.filter((p) => String(p.categoryName).toLowerCase() === String(category).toLowerCase());
      }
      if (featured === 'true') items = items.filter((p) => p.isFeatured);
      if (search && String(search).trim()) {
        const q = String(search).trim().toLowerCase();
        items = items.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        );
      }
      return res.json({ success: true, data: items.slice(0, limitNum), categories: store.productCategories });
    }

    const filter = { isActive: true };
    if (category && category !== 'all') {
      filter.categoryName = new RegExp(`^${category}$`, 'i');
    }
    if (featured === 'true') {
      filter.isFeatured = true;
    }
    if (search && String(search).trim()) {
      const q = String(search).trim();
      filter.$or = [
        { name: new RegExp(q, 'i') },
        { brand: new RegExp(q, 'i') },
        { description: new RegExp(q, 'i') },
      ];
    }
    const [products, categories] = await Promise.all([
      AffiliateProduct.find(filter).sort({ isFeatured: -1, rating: -1 }).limit(limitNum),
      ProductCategory.find().sort({ order: 1, name: 1 }),
    ]);
    res.json({ success: true, data: products, categories });
  } catch (err) {
    next(err);
  }
};

const trackAffiliateClick = async (req, res, next) => {
  try {
    if (!getDbStatus()) {
      const product = store.products.find((p) => p._id === req.params.id || p.slug === req.params.id);
      if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
      product.clickCount = (product.clickCount || 0) + 1;
      return res.json({
        success: true,
        redirectUrl: product.affiliateUrl,
        merchantName: product.merchantName,
        clickCount: product.clickCount,
      });
    }
    const product = await AffiliateProduct.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    product.clickCount += 1;
    await product.save({ validateBeforeSave: false });

    await AffiliateClick.create({
      productId: product._id,
      productSlug: product.slug,
      merchantName: product.merchantName,
      sourcePage: req.body.sourcePage || '/',
      referrer: req.get('referer') || '',
      userAgent: req.get('user-agent') || '',
    });

    res.json({
      success: true,
      redirectUrl: product.affiliateUrl,
      merchantName: product.merchantName,
      clickCount: product.clickCount,
    });
  } catch (err) {
    next(err);
  }
};

const createProduct = async (req, res, next) => {
  try {
    if (!getDbStatus()) {
      const created = { _id: genId(), isActive: true, clickCount: 0, ...req.body };
      store.products.unshift(created);
      return res.status(201).json({ success: true, data: created });
    }
    const created = await AffiliateProduct.create(req.body);
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProducts, trackAffiliateClick, createProduct };
