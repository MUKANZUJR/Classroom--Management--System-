const nodemailer = require('nodemailer');

const requiredEmailConfig = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS'];

const isEmailConfigured = () => requiredEmailConfig.every((key) => Boolean(process.env[key]));

const getMissingEmailConfig = () => requiredEmailConfig.filter((key) => !process.env[key]);

const createTransporter = () => {
  if (!isEmailConfigured()) {
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

const sendPasswordResetEmail = async ({ to, code }) => {
  const transporter = createTransporter();

  if (!transporter) {
    const missingConfig = getMissingEmailConfig().join(', ');
    throw new Error(`Email service is not configured. Missing: ${missingConfig}`);
  }

  await transporter.sendMail({
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
    to,
    subject: 'Your password reset code',
    text: `Your password reset code is ${code}. It expires in 30 minutes.`,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.5;">
        <h2>Password reset code</h2>
        <p>Use this 6-digit code to reset your password:</p>
        <p style="font-size: 28px; font-weight: bold; letter-spacing: 6px;">${code}</p>
        <p>This code expires in 30 minutes. If you did not request it, you can ignore this email.</p>
      </div>
    `,
  });

  return { sent: true };
};

module.exports = {
  isEmailConfigured,
  sendPasswordResetEmail,
};
