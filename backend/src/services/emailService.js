const nodemailer = require('nodemailer');

const DEFAULT_SUPPORT_EMAIL = 'lifenextway0@gmail.com';

const createTransporter = () => {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return null;
  }
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

const getSenderAddress = () => process.env.SMTP_USER || process.env.NEWSLETTER_FROM_EMAIL || DEFAULT_SUPPORT_EMAIL;
const getSupportAddress = () => process.env.CONTACT_RECEIVER_EMAIL || DEFAULT_SUPPORT_EMAIL;

// 1A. Newsletter: Welcome email to the subscribed user
const sendWelcomeNewsletterEmail = async (toEmail) => {
  const transporter = createTransporter();
  if (!transporter) {
    console.log(`[Newsletter Log] Welcome email queued for ${toEmail}`);
    return { sent: false, mode: 'logged', to: toEmail };
  }
  await transporter.sendMail({
    from: `"LifeNextWay" <${getSenderAddress()}>`,
    replyTo: getSupportAddress(),
    to: toEmail,
    subject: 'Welcome to LifeNextWay: Plan. Maintain. Improve.',
    html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#344E41;border:1px solid #DAD7CD;border-radius:12px;padding:24px;">
      <h2 style="color:#3A5A40;margin-top:0;">Welcome to LifeNextWay!</h2>
      <p>Thank you for subscribing to our newsletter. You will now receive seasonal home maintenance checklists, smart calculator tips, and step-by-step renovation guides.</p>
      <p style="font-size:13px;color:#588157;margin-bottom:0;">LifeNextWay • Plan. Maintain. Improve.<br/>Support: ${getSupportAddress()}</p>
    </div>`,
  });
  return { sent: true, mode: 'smtp', to: toEmail };
};

// 1B. Newsletter: Notification email to admin (lifenextway0@gmail.com)
const sendNewSubscriberAdminNotification = async (subscriberEmail, source = 'website') => {
  const transporter = createTransporter();
  const receiver = getSupportAddress();
  if (!transporter) {
    console.log(`[Newsletter Admin Log] New subscriber ${subscriberEmail} -> ${receiver}`);
    return { sent: false, mode: 'logged' };
  }
  await transporter.sendMail({
    from: `"LifeNextWay Alerts" <${getSenderAddress()}>`,
    to: receiver,
    replyTo: subscriberEmail,
    subject: `[LifeNextWay] New Newsletter Subscriber: ${subscriberEmail}`,
    html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#344E41;border:1px solid #DAD7CD;border-radius:12px;padding:24px;">
      <h2 style="color:#3A5A40;margin-top:0;">New Newsletter Subscriber</h2>
      <p>A new user has subscribed to the <strong>LifeNextWay</strong> newsletter:</p>
      <p style="background:#F8F7F2;padding:12px 16px;border-radius:8px;border:1px solid #DAD7CD;">
        <strong>Subscriber Email:</strong> ${subscriberEmail}<br/>
        <strong>Source:</strong> ${source}<br/>
        <strong>Time:</strong> ${new Date().toLocaleString()}
      </p>
    </div>`,
  });
  return { sent: true, mode: 'smtp' };
};

// 2A. Contact Form: Inquiry/question sent to admin (lifenextway0@gmail.com)
const sendContactNotification = async ({ fullName, email, subject, message }) => {
  const transporter = createTransporter();
  const receiver = getSupportAddress();
  if (!transporter) {
    console.log(`[Contact Admin Log] To: ${receiver} | From: ${fullName} <${email}> | Subject: ${subject}`);
    return { sent: false, mode: 'logged' };
  }
  await transporter.sendMail({
    from: `"LifeNextWay Contact" <${getSenderAddress()}>`,
    to: receiver,
    replyTo: email,
    subject: `[LifeNextWay Question] ${subject}`,
    html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#344E41;border:1px solid #DAD7CD;border-radius:12px;padding:24px;">
      <h2 style="color:#3A5A40;margin-top:0;">New Contact Us Question</h2>
      <p style="background:#F8F7F2;padding:12px 16px;border-radius:8px;border:1px solid #DAD7CD;">
        <strong>Name:</strong> ${fullName}<br/>
        <strong>User Email:</strong> ${email}<br/>
        <strong>Subject:</strong> ${subject}
      </p>
      <h3 style="color:#3A5A40;font-size:15px;">User's Message / Question:</h3>
      <p style="white-space:pre-line;background:#FFFFFF;padding:14px;border-radius:8px;border:1px solid #DAD7CD;">${message}</p>
      <p style="font-size:12px;color:#588157;">Tip: Click Reply in Gmail to respond directly to ${email}.</p>
    </div>`,
  });
  return { sent: true, mode: 'smtp' };
};

// 2B. Contact Form: Automatic confirmation email sent to the user
const sendContactUserConfirmation = async ({ fullName, email, subject, message }) => {
  const transporter = createTransporter();
  if (!transporter) {
    console.log(`[Contact User Log] Confirmation queued for ${email}`);
    return { sent: false, mode: 'logged' };
  }
  await transporter.sendMail({
    from: `"LifeNextWay Support" <${getSenderAddress()}>`,
    replyTo: getSupportAddress(),
    to: email,
    subject: `We received your message: ${subject} | LifeNextWay`,
    html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#344E41;border:1px solid #DAD7CD;border-radius:12px;padding:24px;">
      <h2 style="color:#3A5A40;margin-top:0;">Thank you for contacting LifeNextWay, ${fullName}!</h2>
      <p>We have received your question and our team will review it and reply to you shortly.</p>
      <div style="background:#F8F7F2;padding:12px 16px;border-radius:8px;border:1px solid #DAD7CD;margin:16px 0;">
        <strong>Subject:</strong> ${subject}<br/>
        <strong>Your Message:</strong><br/>
        <span style="white-space:pre-line;">${message}</span>
      </div>
      <p style="font-size:13px;color:#588157;margin-bottom:0;">LifeNextWay • Plan. Maintain. Improve.<br/>Need to add more details? Simply reply to this email (${getSupportAddress()}).</p>
    </div>`,
  });
  return { sent: true, mode: 'smtp' };
};

module.exports = {
  sendWelcomeNewsletterEmail,
  sendNewSubscriberAdminNotification,
  sendContactNotification,
  sendContactUserConfirmation,
  DEFAULT_SUPPORT_EMAIL,
};
