const mongoose = require('mongoose');

const stepSchema = new mongoose.Schema(
  {
    stepNumber: { type: Number, required: true },
    title: { type: String, required: true },
    details: { type: String, required: true },
    safetyNote: { type: String, default: '' },
  },
  { _id: false }
);

const faqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
  },
  { _id: false }
);

const guideSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    summary: { type: String, required: true, trim: true },
    featuredImage: { type: String, required: true },
    featuredImageAlt: { type: String, required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'GuideCategory', index: true },
    categoryName: { type: String, required: true, index: true },
    publishedAt: { type: Date, default: Date.now, index: true },
    estimatedTime: { type: String, default: '45 mins' },
    difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Pro / Specialist'], default: 'Beginner' },
    steps: [stepSchema],
    relatedToolSlugs: [{ type: String, trim: true }],
    relatedArticleSlugs: [{ type: String, trim: true }],
    relatedProductSlugs: [{ type: String, trim: true }],
    faqs: [faqSchema],
    isPublished: { type: Boolean, default: true, index: true },
    seo: {
      metaTitle: { type: String, trim: true },
      metaDescription: { type: String, trim: true },
      canonicalUrl: { type: String, trim: true },
    },
  },
  { timestamps: true }
);

guideSchema.index({ title: 'text', summary: 'text', categoryName: 'text' });

module.exports = mongoose.model('Guide', guideSchema);
