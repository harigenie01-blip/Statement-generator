import express from 'express';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import crypto from 'crypto';

dotenv.config();

const app = express();
const port = process.env.EMAIL_SERVER_PORT || 3001;
const serverBase = process.env.EMAIL_SERVER_URL || `http://localhost:${port}`;
const pendingApprovals = new Map();

app.use(express.json());

const adminEmail = process.env.ADMIN_EMAIL || 'hari.genie01@gmail.com';
const senderEmail = process.env.SENDER_EMAIL || 'hari.genie01@gmail.com';

app.post('/api/send-approval', async (req, res) => {
  const { username } = req.body;
  if (!username) {
    return res.status(400).json({ success: false, error: 'Username is required' });
  }

  const host = process.env.SMTP_HOST;
  const portNumber = Number(process.env.SMTP_PORT || '587');
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return res.status(500).json({
      success: false,
      error: 'SMTP configuration is missing. Set SMTP_HOST, SMTP_USER, and SMTP_PASS in .env.'
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port: portNumber,
      secure: portNumber === 465,
      auth: { user, pass }
    });

    const token = crypto.randomBytes(16).toString('hex');
    const approvalUrl = `${serverBase}/api/approve?token=${token}`;

    pendingApprovals.set(token, {
      username,
      approved: false,
      createdAt: Date.now()
    });

    const message = {
      from: `HDFC EMAIL <${senderEmail}>`,

      to: adminEmail,
      subject: `Approval needed for username ${username}`,
      text: `A new login request has been submitted for username ${username}.\n\nApprove it by opening the following link:\n${approvalUrl}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #111;">
          <p>A new login request has been submitted for username <strong>${username}</strong>.</p>
          <p>Please review the request and then click the button below to approve it.</p>
          <p style="text-align:center; margin: 24px 0;">
            <a href="${approvalUrl}" style="display:inline-block; padding:12px 24px; background:#1d4ed8; color:#fff; text-decoration:none; border-radius:8px; font-weight:600;">Approve Login Request</a>
          </p>
          <p>If the button does not work, copy and paste this URL into your browser:</p>
          <p><a href="${approvalUrl}" style="color:#2563eb;">${approvalUrl}</a></p>
        </div>
      `
    };

    await transporter.sendMail(message);
    return res.json({ success: true, token });
  } catch (error) {
    console.error('Email send error:', error);
    const message = error instanceof Error ? error.message : JSON.stringify(error);
    return res.status(500).json({ success: false, error: message });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/approval-status', (req, res) => {
  const token = String(req.query.token || '');
  const request = pendingApprovals.get(token);
  if (!request) {
    return res.status(404).json({ success: false, error: 'Approval request not found' });
  }
  return res.json({ success: true, approved: request.approved });
});

app.get('/api/approve', (req, res) => {
  const token = String(req.query.token || '');
  const request = pendingApprovals.get(token);
  if (!request) {
    return res.status(404).send('<h1>Approval not found</h1><p>The approval token is invalid or expired.</p>');
  }
  request.approved = true;
  return res.send(`
    <html>
      <body style="font-family: Arial, sans-serif; background: #0b1120; color: #f8fafc; display:flex; align-items:center; justify-content:center; min-height:100vh; margin:0;">
        <div style="max-width:500px; width:100%; background:#111827; border:1px solid rgba(255,255,255,0.08); border-radius:18px; padding:28px; box-shadow:0 12px 40px rgba(0,0,0,0.35);">
          <h1 style="margin-top:0; color:#fff;">Request Approved</h1>
          <p style="line-height:1.6; color:#cbd5e1;">The login request for <strong>${request.username}</strong> has been approved. You can now return to the statement generator.</p>
        </div>
      </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Email server running on http://localhost:${port}`);
});