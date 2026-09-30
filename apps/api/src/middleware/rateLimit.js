import rateLimit from 'express-rate-limit';

/**
 * General API rate limiter.
 */
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: { ok: false, error: 'Too many requests, please try again later' },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * Stricter limiter for submissions.
 */
export const submitLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10,
  message: { ok: false, error: 'Too many submissions, please try again later' },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * Limiter for reports.
 */
export const reportLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 20,
  message: { ok: false, error: 'Too many reports, please try again later' },
  standardHeaders: true,
  legacyHeaders: false,
});
