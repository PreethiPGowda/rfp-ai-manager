import nodemailer from 'nodemailer';
import { config } from '../config/env';

const transporter = nodemailer.createTransport({
  host: config.smtpHost,
  port: config.smtpPort,
  secure: config.smtpPort === 465,
  auth: {
    user: config.smtpUser,
    pass: config.smtpPassword,
  },
});

export const emailService = {
  sendMail: async (to: string, subject: string, text: string, html?: string) => {
    if (!config.smtpHost || !config.smtpUser || !config.smtpPassword) {
      console.error('[emailService] SMTP is not configured. Skipping send.');
      return;
    }

    try {
      const info = await transporter.sendMail({
        from: config.emailFrom,
        to,
        subject,
        text,
        html,
      });

      console.log('[emailService] Sent mail:', info.messageId);
    } catch (err) {
      console.error('[emailService] Failed to send mail (non-fatal):', err);
    }
  },
};
