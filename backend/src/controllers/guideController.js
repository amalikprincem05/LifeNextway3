const Guide = require('../models/Guide');
const GuideCategory = require('../models/GuideCategory');
const { getDbStatus } = require('../config/db');
const { store, genId } = require('../utils/memoryStore');

const getGuides = async (req, res, next) => {
  try {
    const { category, search, limit = 24 } = req.query;
    const limitNum = Math.min(50, Number(limit) || 24);

    if (!getDbStatus()) {
      let items = store.guides.filter((g) => g.isPublished !== false);
      if (category && category !== 'all') {
        items = items.filter((g) => String(g.categoryName).toLowerCase() === String(category).toLowerCase());
      }
      if (search && String(search).trim()) {
        const q = String(search).trim().toLowerCase();
        items = items.filter(
          (g) =>
            g.title.toLowerCase().includes(q) ||
            g.summary.toLowerCase().includes(q) ||
            g.categoryName.toLowerCase().includes(q)
        );
      }
      return res.json({ success: true, data: items.slice(0, limitNum), categories: store.guideCategories });
    }

    const filter = { isPublished: true };
    if (category && category !== 'all') {
      filter.categoryName = new RegExp(`^${category}$`, 'i');
    }
    if (search && String(search).trim()) {
      const q = String(search).trim();
      filter.$or = [
        { title: new RegExp(q, 'i') },
        { summary: new RegExp(q, 'i') },
        { categoryName: new RegExp(q, 'i') },
      ];
    }
    const [guides, categories] = await Promise.all([
      Guide.find(filter).sort({ publishedAt: -1 }).limit(limitNum),
      GuideCategory.find().sort({ order: 1, name: 1 }),
    ]);
    res.json({ success: true, data: guides, categories });
  } catch (err) {
    next(err);
  }
};

const getGuideBySlug = async (req, res, next) => {
  try {
    const slug = req.params.slug.toLowerCase();
    if (!getDbStatus()) {
      const guide = store.guides.find((g) => g.slug === slug && g.isPublished !== false);
      if (!guide) return res.status(404).json({ success: false, message: 'Guide not found' });
      return res.json({ success: true, data: guide });
    }
    const guide = await Guide.findOne({ slug, isPublished: true });
    if (!guide) {
      return res.status(404).json({ success: false, message: 'Guide not found' });
    }
    res.json({ success: true, data: guide });
  } catch (err) {
    next(err);
  }
};

const createGuide = async (req, res, next) => {
  try {
    if (!getDbStatus()) {
      const created = { _id: genId(), isPublished: true, ...req.body };
      store.guides.unshift(created);
      return res.status(201).json({ success: true, data: created });
    }
    const created = await Guide.create(req.body);
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
};

module.exports = { getGuides, getGuideBySlug, createGuide };
