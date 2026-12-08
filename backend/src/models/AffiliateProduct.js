const mongoose = require('mongoose');

const affiliateProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    imageUrl: { type: String, required: true },
    imageAlt: { type: String, required: true },
    description: { type: String, required: true, trim: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'ProductCategory', index: true },
    categoryName: { type: String, required: true, index: true },
    brand: { type: String, required: true, trim: true },
    price: { type: Number, min: 0 },
    currency: { type: String, default: 'USD' },
    rating: { type: Number, min: 0, max: 5, default: 4.8 },
    reviewCount: { type: Number, default: 120 },
    features: [{ type: String, trim: true }],
    pros: [{ type: String, trim: true }],
    cons: [{ type: String, trim: true }],
    affiliateUrl: { type: String, required: true, trim: true },
    merchantName: { type: String, required: true, trim: true },
    disclosureText: {
      type: String,
      default: 'As an affiliate partner, LifeNextWay may earn a qualifying commission from purchases made through this link at no extra cost to you.',
    },
    relatedToolSlugs: [{ type: String, trim: true }],
    clickCount: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false, index: true },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

affiliateProductSchema.index({ name: 'text', description: 'text', brand: 'text', categoryName: 'text' });

module.exports = mongoose.model('AffiliateProduct', affiliateProductSchema);
