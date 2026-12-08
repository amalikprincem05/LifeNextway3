const mongoose = require('mongoose');

const faqItemSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
  },
  { _id: false }
);

const blogPostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    excerpt: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    thumbnailUrl: { type: String, required: true },
    thumbnailAlt: { type: String, required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'BlogCategory', index: true },
    categoryName: { type: String, required: true, index: true },
    author: {
      name: { type: String, default: 'LifeNextWay Editorial Team' },
      role: { type: String, default: 'Home Improvement & Building Specialist' },
    },
    publishedAt: { type: Date, default: Date.now, index: true },
    readingTimeMinutes: { type: Number, default: 6 },
    views: { type: Number, default: 0, index: true },
    isFeatured: { type: Boolean, default: false, index: true },
    isPublished: { type: Boolean, default: true, index: true },
    tags: [{ type: String, trim: true }],
    relatedToolSlugs: [{ type: String, trim: true }],
    relatedProductSlugs: [{ type: String, trim: true }],
    faqs: [faqItemSchema],
    seo: {
      metaTitle: { type: String, trim: true },
      metaDescription: { type: String, trim: true },
      canonicalUrl: { type: String, trim: true },
    },
  },
  { timestamps: true }
);

blogPostSchema.index({ title: 'text', excerpt: 'text', content: 'text', tags: 'text' });

module.exports = mongoose.model('BlogPost', blogPostSchema);
