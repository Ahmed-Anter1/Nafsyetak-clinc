const nodemailer = require('nodemailer');

const requiredSmtpVariables = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS'];

const escapeHtml = (value = '') => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

const createTransporter = () => {
    const missingVariables = requiredSmtpVariables.filter((key) => !process.env[key]);
    if (missingVariables.length) {
        throw new Error(`Email delivery is not configured: ${missingVariables.join(', ')}`);
    }

    const port = Number(process.env.SMTP_PORT);
    const secure = process.env.SMTP_SECURE === 'true' || port === 465;

    return nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    });
};

exports.sendPasswordResetEmail = async ({ to, name, resetUrl }) => {
    const transporter = createTransporter();
    const safeName = escapeHtml(name || 'Nafsyetak user');
    const safeResetUrl = escapeHtml(resetUrl);
    const from = process.env.RESET_FROM_EMAIL || process.env.SMTP_USER;

    await transporter.sendMail({
        from: `Nafsyetak Clinic <${from}>`,
        to,
        subject: 'Reset your Nafsyetak password',
        text: `Use this link to reset your password. It expires in 15 minutes: ${resetUrl}`,
        html: `
            <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#263238">
                <h2 style="color:#0f766e">Nafsyetak Clinic</h2>
                <p>Hello ${safeName},</p>
                <p>We received a request to reset your password. This link expires in 15 minutes.</p>
                <p style="margin:28px 0">
                    <a href="${safeResetUrl}" style="background:#0f766e;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none">
                        Reset password
                    </a>
                </p>
                <p>If you did not request this, you can safely ignore this email.</p>
            </div>
        `
    });
};
