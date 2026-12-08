const mongoose = require('mongoose');

const affiliateClickSchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'AffiliateProduct', required: true, index: true },
    productSlug: { type: String, required: true, trim: true, index: true },
    merchantName: { type: String, required: true, trim: true },
    sourcePage: { type: String, trim: true, default: '/' },
    referrer: { type: String, trim: true, default: '' },
    userAgent: { type: String, trim: true, default: '' },
    clickedAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AffiliateClick', affiliateClickSchema);
