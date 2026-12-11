import rateLimit from 'express-rate-limit';

const isLocal = process.env.NODE_ENV !== 'production';

const createLimiter = (windowMs, max, error) =>
  rateLimit({
    windowMs,
    max,
    skip: () => isLocal,
    message: { ok: false, error },
    standardHeaders: true,
    legacyHeaders: false,
  });

/**
 * General API rate limiter.
 */
export const apiLimiter = createLimiter(
  15 * 60 * 1000,
  40,
  'Too many requests, please try again later'
);

/**
 * Limiter for submissions.
 */
export const submitLimiter = createLimiter(
  60 * 60 * 1000,
  3,
  'Too many submissions, please try again later'
);

/**
 * Limiter for reports.
 */
export const reportLimiter = createLimiter(
  60 * 60 * 1000,
  5,
  'Too many reports, please try again later'
);