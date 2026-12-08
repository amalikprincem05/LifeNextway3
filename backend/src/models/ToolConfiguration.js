const mongoose = require('mongoose');

const toolConfigurationSchema = new mongoose.Schema(
  {
    toolNumber: { type: Number, required: true, unique: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    title: { type: String, required: true, trim: true },
    shortDescription: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    ctaLabel: { type: String, default: 'Calculate Now' },
    illustrationKey: { type: String, required: true },
    isFeaturedOnHome: { type: Boolean, default: false, index: true },
    defaultParams: { type: mongoose.Schema.Types.Mixed, default: {} },
    howToUseSteps: [{ type: String }],
    faqs: [
      {
        question: String,
        answer: String,
      },
    ],
    relatedGuideSlugs: [{ type: String }],
    relatedBlogSlugs: [{ type: String }],
    relatedProductSlugs: [{ type: String }],
    relatedToolSlugs: [{ type: String }],
    seo: {
      metaTitle: String,
      metaDescription: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ToolConfiguration', toolConfigurationSchema);
