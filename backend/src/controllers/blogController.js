const BlogPost = require('../models/BlogPost');
const BlogCategory = require('../models/BlogCategory');
const { getDbStatus } = require('../config/db');
const { store, genId } = require('../utils/memoryStore');

const getPosts = async (req, res, next) => {
  try {
    const { category, search, featured, sort = 'latest', page = 1, limit = 18 } = req.query;
    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(50, Math.max(1, Number(limit) || 18));
    const skip = (pageNum - 1) * limitNum;

    if (!getDbStatus()) {
      let items = store.posts.filter((p) => p.isPublished !== false);
      if (category && category !== 'all') {
        items = items.filter((p) => String(p.categoryName).toLowerCase() === String(category).toLowerCase());
      }
      if (featured === 'true') {
        items = items.filter((p) => p.isFeatured);
      }
      if (search && String(search).trim()) {
        const q = String(search).trim().toLowerCase();
        items = items.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.excerpt.toLowerCase().includes(q) ||
            p.content.toLowerCase().includes(q)
        );
      }
      items.sort((a, b) =>
        sort === 'popular'
          ? (b.views || 0) - (a.views || 0)
          : String(b.publishedAt).localeCompare(String(a.publishedAt))
      );
      const total = items.length;
      return res.json({
        success: true,
        data: items.slice(skip, skip + limitNum),
        categories: store.blogCategories,
        pagination: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) || 1 },
      });
    }

    const filter = { isPublished: true };
    if (category && category !== 'all') {
      filter.categoryName = new RegExp(`^${category}$`, 'i');
    }
    if (featured === 'true') {
      filter.isFeatured = true;
    }
    if (search && String(search).trim()) {
      const q = String(search).trim();
      filter.$or = [
        { title: new RegExp(q, 'i') },
        { excerpt: new RegExp(q, 'i') },
        { content: new RegExp(q, 'i') },
        { tags: new RegExp(q, 'i') },
      ];
    }

    const sortSpec = sort === 'popular' ? { views: -1, publishedAt: -1 } : { publishedAt: -1 };
    const [posts, total, categories] = await Promise.all([
      BlogPost.find(filter).sort(sortSpec).skip(skip).limit(limitNum),
      BlogPost.countDocuments(filter),
      BlogCategory.find().sort({ order: 1, name: 1 }),
    ]);

    res.json({
      success: true,
      data: posts,
      categories,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum) || 1,
      },
    });
  } catch (err) {
    next(err);
  }
};

const getPostBySlug = async (req, res, next) => {
  try {
    const slug = req.params.slug.toLowerCase();
    if (!getDbStatus()) {
      const post = store.posts.find((p) => p.slug === slug && p.isPublished !== false);
      if (!post) return res.status(404).json({ success: false, message: 'Blog article not found' });
      post.views = (post.views || 0) + 1;
      return res.json({ success: true, data: post });
    }
    const post = await BlogPost.findOneAndUpdate(
      { slug, isPublished: true },
      { $inc: { views: 1 } },
      { new: true }
    );
    if (!post) {
      return res.status(404).json({ success: false, message: 'Blog article not found' });
    }
    res.json({ success: true, data: post });
  } catch (err) {
    next(err);
  }
};

const createPost = async (req, res, next) => {
  try {
    if (!getDbStatus()) {
      const created = { _id: genId(), isPublished: true, views: 0, ...req.body };
      store.posts.unshift(created);
      return res.status(201).json({ success: true, data: created });
    }
    const created = await BlogPost.create(req.body);
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
};

const updatePost = async (req, res, next) => {
  try {
    if (!getDbStatus()) {
      const idx = store.posts.findIndex((p) => p._id === req.params.id);
      if (idx === -1) return res.status(404).json({ success: false, message: 'Blog post not found' });
      store.posts[idx] = { ...store.posts[idx], ...req.body };
      return res.json({ success: true, data: store.posts[idx] });
    }
    const updated = await BlogPost.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ success: false, message: 'Blog post not found' });
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
};

const deletePost = async (req, res, next) => {
  try {
    if (!getDbStatus()) {
      const idx = store.posts.findIndex((p) => p._id === req.params.id);
      if (idx === -1) return res.status(404).json({ success: false, message: 'Blog post not found' });
      store.posts.splice(idx, 1);
      return res.json({ success: true, message: 'Blog post deleted' });
    }
    const deleted = await BlogPost.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Blog post not found' });
    res.json({ success: true, message: 'Blog post deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getPosts, getPostBySlug, createPost, updatePost, deletePost };
