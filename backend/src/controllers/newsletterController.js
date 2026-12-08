const NewsletterSubscriber = require('../models/NewsletterSubscriber');
const { getDbStatus } = require('../config/db');
const { store, genId } = require('../utils/memoryStore');
const {
  sendWelcomeNewsletterEmail,
  sendNewSubscriberAdminNotification,
} = require('../services/emailService');

const notifyBothSides = async (email, source) => {
  const results = await Promise.allSettled([
    sendWelcomeNewsletterEmail(email),
    sendNewSubscriberAdminNotification(email, source),
  ]);
  results.forEach((r) => {
    if (r.status === 'rejected') {
      console.error('[Newsletter Email Error]:', r.reason?.message || r.reason);
    }
  });
};

const subscribe = async (req, res, next) => {
  try {
    const email = String(req.body.email || '').toLowerCase().trim();
    const privacyConsent = Boolean(req.body.privacyConsent);
    const source = req.body.source || 'homepage';

    if (!privacyConsent) {
      return res.status(400).json({
        success: false,
        message: 'Please accept the privacy consent to subscribe to the newsletter.',
      });
    }

    if (!getDbStatus()) {
      const existingMem = store.subscribers.find((s) => s.email === email);
      if (existingMem && existingMem.status === 'active') {
        return res.status(409).json({
          success: false,
          message: 'This email address is already subscribed to LifeNextWay updates.',
        });
      }
      if (existingMem) {
        existingMem.status = 'active';
        existingMem.privacyConsent = true;
        existingMem.subscribedAt = new Date();
        existingMem.unsubscribedAt = null;
      } else {
        store.subscribers.push({
          _id: genId(),
          email,
          privacyConsent: true,
          status: 'active',
          source,
          subscribedAt: new Date(),
        });
      }
      await notifyBothSides(email, source);
      return res.status(201).json({
        success: true,
        message: 'Thank you for subscribing to LifeNextWay! Check your inbox for home care tips.',
      });
    }

    const existing = await NewsletterSubscriber.findOne({ email });
    if (existing) {
      if (existing.status === 'active') {
        return res.status(409).json({
          success: false,
          message: 'This email address is already subscribed to LifeNextWay updates.',
        });
      }
      existing.status = 'active';
      existing.privacyConsent = true;
      existing.subscribedAt = new Date();
      existing.unsubscribedAt = null;
      await existing.save();
      await notifyBothSides(email, source);
      return res.status(200).json({
        success: true,
        message: 'Welcome back! Your newsletter subscription has been reactivated.',
      });
    }

    await NewsletterSubscriber.create({
      email,
      privacyConsent,
      status: 'active',
      source,
    });

    await notifyBothSides(email, source);

    res.status(201).json({
      success: true,
      message: 'Thank you for subscribing to LifeNextWay! Check your inbox for home care tips.',
    });
  } catch (err) {
    next(err);
  }
};

const unsubscribe = async (req, res, next) => {
  try {
    const email = String(req.body.email || '').toLowerCase().trim();
    if (!getDbStatus()) {
      const subMem = store.subscribers.find((s) => s.email === email);
      if (!subMem) return res.status(404).json({ success: false, message: 'Subscription email not found.' });
      subMem.status = 'unsubscribed';
      subMem.unsubscribedAt = new Date();
      return res.json({ success: true, message: 'You have been unsubscribed from LifeNextWay emails.' });
    }
    const sub = await NewsletterSubscriber.findOne({ email });
    if (!sub) {
      return res.status(404).json({ success: false, message: 'Subscription email not found.' });
    }
    sub.status = 'unsubscribed';
    sub.unsubscribedAt = new Date();
    await sub.save();
    res.json({ success: true, message: 'You have been unsubscribed from LifeNextWay emails.' });
  } catch (err) {
    next(err);
  }
};

module.exports = { subscribe, unsubscribe };
