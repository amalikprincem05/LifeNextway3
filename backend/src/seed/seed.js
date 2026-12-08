require('dotenv').config();
const { connectDB } = require('../config/db');
const User = require('../models/User');
const BlogCategory = require('../models/BlogCategory');
const BlogPost = require('../models/BlogPost');
const GuideCategory = require('../models/GuideCategory');
const Guide = require('../models/Guide');
const ProductCategory = require('../models/ProductCategory');
const AffiliateProduct = require('../models/AffiliateProduct');
const ToolConfiguration = require('../models/ToolConfiguration');
const MaintenanceTask = require('../models/MaintenanceTask');
const NewsletterSubscriber = require('../models/NewsletterSubscriber');
const ContactMessage = require('../models/ContactMessage');
const { toolsSeed, guidesSeed, blogPostsSeed, productsSeed } = require('./seedData');

const runSeed = async () => {
  await connectDB();

  // 1. Seed default editor/admin user if none exists
  const adminEmail = 'editor@lifenextway.com';
  const existingUser = await User.findOne({ email: adminEmail });
  if (!existingUser) {
    await User.create({
      name: 'LifeNextWay Content Editor',
      email: adminEmail,
      passwordHash: await User.hashPassword('LifeNextWay@2026'),
      role: 'editor',
    });
  }

  // 2. Seed Blog Categories & Posts
  const blogCatNames = ['Home Maintenance', 'Energy Saving', 'Renovation', 'Painting', 'Plumbing'];
  const blogCatMap = {};
  for (let i = 0; i < blogCatNames.length; i++) {
    const name = blogCatNames[i];
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const doc = await BlogCategory.findOneAndUpdate(
      { slug },
      { name, slug, order: i + 1 },
      { upsert: true, new: true }
    );
    blogCatMap[name] = doc._id;
  }

  for (const post of blogPostsSeed) {
    await BlogPost.findOneAndUpdate(
      { slug: post.slug },
      { ...post, category: blogCatMap[post.categoryName] || null },
      { upsert: true, new: true }
    );
  }

  // 3. Seed Guide Categories & Guides
  const guideCatNames = [
    'Home Maintenance',
    'Painting',
    'Flooring',
    'Plumbing',
    'Electrical',
    'Renovation',
    'Home Safety',
    'Energy Saving',
    'Water Management',
  ];
  const guideCatMap = {};
  for (let i = 0; i < guideCatNames.length; i++) {
    const name = guideCatNames[i];
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const doc = await GuideCategory.findOneAndUpdate(
      { slug },
      { name, slug, order: i + 1 },
      { upsert: true, new: true }
    );
    guideCatMap[name] = doc._id;
  }

  for (const guide of guidesSeed) {
    await Guide.findOneAndUpdate(
      { slug: guide.slug },
      { ...guide, category: guideCatMap[guide.categoryName] || null },
      { upsert: true, new: true }
    );
  }

  // 4. Seed Product Categories & Affiliate Products
  const prodCatNames = [
    'Painting Supplies',
    'Power Tools',
    'Flooring Products',
    'Plumbing Equipment',
    'Electrical Products',
    'Home Maintenance Kits',
    'Measuring Tools',
    'Home Safety Equipment',
  ];
  const prodCatMap = {};
  for (let i = 0; i < prodCatNames.length; i++) {
    const name = prodCatNames[i];
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const doc = await ProductCategory.findOneAndUpdate(
      { slug },
      { name, slug, order: i + 1 },
      { upsert: true, new: true }
    );
    prodCatMap[name] = doc._id;
  }

  for (const prod of productsSeed) {
    await AffiliateProduct.findOneAndUpdate(
      { slug: prod.slug },
      { ...prod, category: prodCatMap[prod.categoryName] || null },
      { upsert: true, new: true }
    );
  }

  // 5. Seed All 12 Tools
  for (const tool of toolsSeed) {
    await ToolConfiguration.findOneAndUpdate(
      { slug: tool.slug },
      tool,
      { upsert: true, new: true }
    );
  }

  // 6. Seed Sample Maintenance Tasks, Subscriber & Contact Message if empty
  if ((await MaintenanceTask.countDocuments()) === 0) {
    await MaintenanceTask.insertMany([
      {
        sessionKey: 'default-home',
        title: 'Inspect under-sink plumbing for leaks',
        frequency: 'Monthly',
        priority: 'High',
        component: 'Plumbing',
        description: 'Check supply lines, P-traps, and cabinet bases for moisture or drips.',
        completed: false,
      },
      {
        sessionKey: 'default-home',
        title: 'Clean gutters and check downspouts',
        frequency: 'Seasonal',
        priority: 'High',
        component: 'Roof & Gutters',
        description: 'Remove leaves and debris so rainwater drains cleanly away from the home.',
        completed: false,
      },
      {
        sessionKey: 'default-home',
        title: 'Test smoke and carbon monoxide detectors',
        frequency: 'Yearly',
        priority: 'High',
        component: 'Safety Systems',
        description: 'Test alarms, replace batteries as needed, and vacuum dust from vents.',
        completed: false,
      },
    ]);
  }

  await NewsletterSubscriber.findOneAndUpdate(
    { email: 'sample.homeowner@example.com' },
    { email: 'sample.homeowner@example.com', privacyConsent: true, status: 'active', source: 'seed' },
    { upsert: true }
  );

  if ((await ContactMessage.countDocuments()) === 0) {
    await ContactMessage.create({
      fullName: 'Alex Morgan',
      email: 'alex.morgan@example.com',
      subject: 'Question about Flooring Wastage Calculation',
      message: 'Hello LifeNextWay team, I love how clean and clear the calculators are. Keep up the great work!',
      status: 'new',
    });
  }

  console.log('Seed completed successfully: 12 tools, guides, blog posts, affiliate products, and sample records.');
  process.exit(0);
};

runSeed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
