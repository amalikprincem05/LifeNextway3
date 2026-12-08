const ContactMessage = require('../models/ContactMessage');
const { getDbStatus } = require('../config/db');
const { store, genId } = require('../utils/memoryStore');
const {
  sendContactNotification,
  sendContactUserConfirmation,
} = require('../services/emailService');

const submitContact = async (req, res, next) => {
  try {
    const { fullName, email, subject, message, honeypot } = req.body;
    if (honeypot && String(honeypot).trim().length > 0) {
      return res.status(200).json({ success: true, message: 'Message received.' });
    }

    const payload = {
      fullName,
      email: String(email).toLowerCase().trim(),
      subject,
      message,
      ipAddress: req.ip || req.headers['x-forwarded-for'] || '',
      status: 'new',
    };

    let savedId;
    if (getDbStatus()) {
      const saved = await ContactMessage.create(payload);
      savedId = saved._id;
    } else {
      const record = { _id: genId(), ...payload, createdAt: new Date() };
      store.contactMessages.push(record);
      savedId = record._id;
    }

    const emailResults = await Promise.allSettled([
      sendContactNotification(payload),
      sendContactUserConfirmation(payload),
    ]);
    emailResults.forEach((r) => {
      if (r.status === 'rejected') {
        console.error('[Contact Email Error]:', r.reason?.message || r.reason);
      }
    });

    res.status(201).json({
      success: true,
      id: savedId,
      message: 'Thank you for reaching out to LifeNextWay. A confirmation has been sent to your email and our team will reply shortly.',
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { submitContact };
