const ToolConfiguration = require('../models/ToolConfiguration');
const Guide = require('../models/Guide');
const BlogPost = require('../models/BlogPost');
const AffiliateProduct = require('../models/AffiliateProduct');
const AnalyticsEvent = require('../models/AnalyticsEvent');
const { getDbStatus } = require('../config/db');
const { store, genId } = require('../utils/memoryStore');

const globalSearch = async (req, res, next) => {
  try {
    const q = String(req.query.q || '').trim();
    if (!q) {
      return res.json({
        success: true,
        query: '',
        results: { tools: [], guides: [], posts: [], products: [] },
      });
    }

    if (!getDbStatus()) {
      const ql = q.toLowerCase();
      return res.json({
        success: true,
        query: q,
        results: {
          tools: store.tools.filter((t) => t.title.toLowerCase().includes(ql) || t.shortDescription.toLowerCase().includes(ql)).slice(0, 12),
          guides: store.guides.filter((g) => g.title.toLowerCase().includes(ql) || g.summary.toLowerCase().includes(ql)).slice(0, 10),
          posts: store.posts.filter((p) => p.title.toLowerCase().includes(ql) || p.excerpt.toLowerCase().includes(ql)).slice(0, 10),
          products: store.products.filter((pr) => pr.name.toLowerCase().includes(ql) || pr.description.toLowerCase().includes(ql)).slice(0, 10),
        },
      });
    }

    const regex = new RegExp(q, 'i');
    const [tools, guides, posts, products] = await Promise.all([
      ToolConfiguration.find({
        $or: [{ title: regex }, { shortDescription: regex }, { category: regex }],
      }).limit(12),
      Guide.find({
        isPublished: true,
        $or: [{ title: regex }, { summary: regex }, { categoryName: regex }],
      }).limit(10),
      BlogPost.find({
        isPublished: true,
        $or: [{ title: regex }, { excerpt: regex }, { categoryName: regex }, { tags: regex }],
      }).limit(10),
      AffiliateProduct.find({
        isActive: true,
        $or: [{ name: regex }, { brand: regex }, { description: regex }, { categoryName: regex }],
      }).limit(10),
    ]);

    res.json({
      success: true,
      query: q,
      results: { tools, guides, posts, products },
    });
  } catch (err) {
    next(err);
  }
};

const trackEvent = async (req, res, next) => {
  try {
    const { eventType, category, label, path, metadata } = req.body;
    if (!getDbStatus()) {
      store.analyticsEvents.push({
        _id: genId(),
        eventType,
        category: category || 'general',
        label: label || '',
        path: path || '/',
        metadata: metadata || {},
        createdAt: new Date(),
      });
      return res.status(201).json({ success: true });
    }
    await AnalyticsEvent.create({
      eventType,
      category: category || 'general',
      label: label || '',
      path: path || '/',
      metadata: metadata || {},
    });
    res.status(201).json({ success: true });
  } catch (err) {
    next(err);
  }
};

module.exports = { globalSearch, trackEvent };
