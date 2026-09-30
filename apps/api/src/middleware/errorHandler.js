/**
 * Global error handler middleware.
 */
export function errorHandler(err, req, res, _next) {
  console.error('[error]', err.message);

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      ok: false,
      errors: Object.values(err.errors).map((e) => e.message),
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ ok: false, error: 'Invalid ID format' });
  }

  if (err.code === 11000) {
    return res.status(409).json({ ok: false, error: 'Duplicate value' });
  }

  res.status(500).json({ ok: false, error: 'Internal server error' });
}
