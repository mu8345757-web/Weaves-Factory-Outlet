import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import nodemailer from 'nodemailer';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes
const OTP_COOLDOWN_MS = 45 * 1000; // 45 seconds between sends per email
const MAX_VERIFY_ATTEMPTS = 5;
const IP_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_IP = 15;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface OtpEntry {
  hash: string;
  salt: string;
  expiresAt: number;
  sentAt: number;
  attempts: number;
}

interface IpBucket {
  count: number;
  resetAt: number;
}

const otpStore = new Map<string, OtpEntry>();
const ipBuckets = new Map<string, IpBucket>();

function normalizeEmail(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const clean = raw.trim().toLowerCase();
  if (!clean || clean.length > 254 || !EMAIL_REGEX.test(clean)) return null;
  return clean;
}

function hashCode(code: string, salt: string): string {
  return crypto.createHash('sha256').update(`${salt}:${code}`).digest('hex');
}

function isCodeEqual(storedHashHex: string, candidateCode: string, salt: string): boolean {
  const candidateHex = hashCode(candidateCode, salt);
  const a = Buffer.from(storedHashHex, 'hex');
  const b = Buffer.from(candidateHex, 'hex');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function checkIpRateLimit(ip: string): boolean {
  const now = Date.now();
  const existing = ipBuckets.get(ip);
  if (!existing || existing.resetAt <= now) {
    ipBuckets.set(ip, { count: 1, resetAt: now + IP_WINDOW_MS });
    return true;
  }
  if (existing.count >= MAX_REQUESTS_PER_IP) {
    return false;
  }
  existing.count += 1;
  return true;
}

// Periodically purge expired OTP records and stale rate limit buckets
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of otpStore.entries()) {
    if (entry.expiresAt <= now) otpStore.delete(key);
  }
  for (const [ip, bucket] of ipBuckets.entries()) {
    if (bucket.resetAt <= now) ipBuckets.delete(ip);
  }
}, 5 * 60 * 1000).unref();

function getGmailCredentials(): { user: string; pass: string } | null {
  const user = (process.env.GMAIL_USER || '').trim();
  const pass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
  if (!user || !pass || !EMAIL_REGEX.test(user)) {
    return null;
  }
  return { user, pass };
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/send-verification-code', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkIpRateLimit(clientIp)) {
      res.status(429).json({
        sent: false,
        error: 'Too many requests. Please wait a few minutes and try again.',
      });
      return;
    }

    const email = normalizeEmail(req.body?.email);
    if (!email) {
      res.status(400).json({
        sent: false,
        error: 'Please enter a valid email address.',
      });
      return;
    }

    const creds = getGmailCredentials();
    if (!creds) {
      res.status(200).json({
        sent: false,
        configured: false,
        error: 'Gmail SMTP is not configured yet.',
      });
      return;
    }

    const now = Date.now();
    const existing = otpStore.get(email);
    if (existing && now - existing.sentAt < OTP_COOLDOWN_MS) {
      const waitSeconds = Math.ceil((OTP_COOLDOWN_MS - (now - existing.sentAt)) / 1000);
      res.status(429).json({
        sent: false,
        configured: true,
        retryAfterSeconds: waitSeconds,
        error: `Please wait ${waitSeconds}s before requesting a new code.`,
      });
      return;
    }

    const code = String(crypto.randomInt(100000, 1000000));
    const salt = crypto.randomBytes(16).toString('hex');
    const hashed = hashCode(code, salt);

    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: creds.user,
          pass: creds.pass,
        },
      });

      await transporter.sendMail({
        from: `"Weaves Factory Outlet" <${creds.user}>`,
        to: email,
        subject: `${code} is your Weaves sign-in code`,
        text: `Your Weaves Factory Outlet sign-in verification code is: ${code}\n\nThis code will expire in 10 minutes and can only be used once.\nIf you did not request this code, you can safely ignore this email.`,
        html: `
          <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 460px; margin: 0 auto; padding: 28px 24px; background: #f4f5f7; border-radius: 12px;">
            <div style="background: #ffffff; border-radius: 10px; padding: 28px 24px; border: 1px solid #e2e8f0;">
              <h2 style="margin: 0 0 6px; color: #0d1b31; font-size: 20px;">Weaves Factory Outlet</h2>
              <p style="margin: 0 0 20px; color: #64748b; font-size: 13px;">Sign-in Verification Code</p>
              <p style="margin: 0 0 12px; color: #0d1b31; font-size: 14px;">Use this 6-digit code to sign in to your account:</p>
              <div style="margin: 16px 0 20px; padding: 14px 18px; background: #0d1b31; border-radius: 8px; text-align: center;">
                <span style="color: #e6b84c; font-size: 30px; font-weight: 800; letter-spacing: 8px; font-variant-numeric: tabular-nums;">${code}</span>
              </div>
              <p style="margin: 0; color: #64748b; font-size: 12px; line-height: 1.5;">
                This code expires in <strong>10 minutes</strong> and can only be used once. If you didn&apos;t request this email, you can ignore it safely.
              </p>
            </div>
          </div>
        `,
      });

      otpStore.set(email, {
        hash: hashed,
        salt,
        expiresAt: now + OTP_TTL_MS,
        sentAt: now,
        attempts: 0,
      });

      res.status(200).json({
        sent: true,
        configured: true,
        expiresInSeconds: Math.floor(OTP_TTL_MS / 1000),
        cooldownSeconds: Math.floor(OTP_COOLDOWN_MS / 1000),
      });
    } catch (err) {
      console.error('Failed to send verification email:', err instanceof Error ? err.message : 'Unknown error');
      res.status(502).json({
        sent: false,
        configured: true,
        error: 'Could not send email right now. Please check your Gmail App Password in Secrets.',
      });
    }
  });

  app.post('/api/verify-code', (req, res) => {
    const email = normalizeEmail(req.body?.email);
    const rawCode = typeof req.body?.code === 'string' ? req.body.code.replace(/\D/g, '') : '';

    if (!email || rawCode.length !== 6) {
      res.status(400).json({
        verified: false,
        error: 'Please enter a valid 6-digit verification code.',
      });
      return;
    }

    const entry = otpStore.get(email);
    if (!entry) {
      res.status(400).json({
        verified: false,
        error: 'No active code found for this email. Please request a new code.',
      });
      return;
    }

    if (Date.now() > entry.expiresAt) {
      otpStore.delete(email);
      res.status(400).json({
        verified: false,
        error: 'This code has expired. Please request a new code.',
      });
      return;
    }

    if (entry.attempts >= MAX_VERIFY_ATTEMPTS) {
      otpStore.delete(email);
      res.status(429).json({
        verified: false,
        error: 'Too many incorrect attempts. Please request a new code.',
      });
      return;
    }

    if (!isCodeEqual(entry.hash, rawCode, entry.salt)) {
      entry.attempts += 1;
      if (entry.attempts >= MAX_VERIFY_ATTEMPTS) {
        otpStore.delete(email);
        res.status(429).json({
          verified: false,
          error: 'Too many incorrect attempts. Please request a new code.',
        });
        return;
      }
      res.status(400).json({
        verified: false,
        error: 'Incorrect verification code. Please check your Gmail and try again.',
      });
      return;
    }

    // Single-use: remove immediately after successful verification
    otpStore.delete(email);
    res.status(200).json({ verified: true });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Weaves server running on http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
