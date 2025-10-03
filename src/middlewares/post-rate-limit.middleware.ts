import type { Request as ExpressRequest } from 'express';
import rateLimit, { type ValueDeterminingMiddleware } from 'express-rate-limit';
import slowDown from 'express-slow-down';
import crypto from 'crypto';

function normalizeUserAgent(ua: unknown): string {
  if (!ua) return 'ua-unknown';
  const s = String(ua).trim().replace(/\s+/g, ' ').toLowerCase();
  return s.length > 256 ? s.slice(0, 256) : s;
}

function getIpFromReq(req: ExpressRequest): string {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.length) {
    return xff.split(',')[0].trim();
  }
  if (Array.isArray(xff) && xff.length) {
    return String(xff[0]);
  }
  return req.ip ?? req.socket.remoteAddress ?? 'ip-unknown';
}

function shortHash(input: string, length = 16): string {
  return crypto
    .createHash('sha256')
    .update(input)
    .digest('hex')
    .slice(0, length);
}

export const keyGenWithUA: ValueDeterminingMiddleware<string> = (req) => {
  const ip = getIpFromReq(req);
  const ua = normalizeUserAgent(req.headers['user-agent']);
  const combined = `${ip}::${ua}`;
  return shortHash(combined);
};

// 5 requêtes/min sans délai, puis 500 ms de délai
export const createPostSpeedLimiter = slowDown({
  windowMs: 60_000,
  delayAfter: 5,
  delayMs: 500,
  keyGenerator: keyGenWithUA,
});

// blocage à 10 requêtes/min
export const createPostLimiter = rateLimit({
  windowMs: 60_000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: keyGenWithUA,
  handler: (req, res) => {
    res
      .status(429)
      .json({ message: 'Trop de messages ont été envoyées, réessayez plus tard.' });
  },
});
