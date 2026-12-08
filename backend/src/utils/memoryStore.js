const crypto = require('crypto');
const seedData = require('../seed/seedData');

const genId = () => crypto.randomBytes(12).toString('hex');

const store = {
  tools: (seedData.toolsSeed || []).map((t) => ({ _id: genId(), ...t })),
  guides: (seedData.guidesSeed || []).map((g) => ({ _id: genId(), isPublished: true, ...g })),
  posts: (seedData.blogPostsSeed || []).map((b) => ({ _id: genId(), isPublished: true, views: 120, ...b })),
  products: (seedData.productsSeed || []).map((p) => ({ _id: genId(), isActive: true, clickCount: 0, ...p })),
  blogCategories: (seedData.blogCategoriesSeed || []).map((c, i) => ({ _id: genId(), order: i + 1, ...c })),
  guideCategories: (seedData.guideCategoriesSeed || []).map((c, i) => ({ _id: genId(), order: i + 1, ...c })),
  productCategories: (seedData.productCategoriesSeed || []).map((c, i) => ({ _id: genId(), order: i + 1, ...c })),
  maintenanceTasks: [],
  savedReports: [],
  subscribers: [],
  contactMessages: [],
  analyticsEvents: [],
};

module.exports = { store, genId };
