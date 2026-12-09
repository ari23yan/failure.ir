import * as failureService from '../services/failureService.js';
import { validateFailureSubmission } from '@failure-ir/shared';

/**
 * POST /api/failures — Submit a new failure.
 */
export async function submitFailure(req, res, next) {
  try {
    const { valid, errors } = validateFailureSubmission(req.body);
    if (!valid) {
      return res.status(400).json({ ok: false, errors });
    }

    const failure = await failureService.createFailure(req.body);
    res.status(201).json({ ok: true, data: { code: failure.code, status: failure.status } });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/failures — Get failures in viewport.
 */
export async function getFailures(req, res, next) {
  try {
    const x = parseFloat(req.query.x) || 0;
    const y = parseFloat(req.query.y) || 0;
    const width = parseFloat(req.query.width) || 2000;
    const height = parseFloat(req.query.height) || 2000;

    const failures = await failureService.getFailuresInViewport({ x, y, width, height });
    res.json({ ok: true, data: failures });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/failures/random — Get a random failure.
 */
export async function getRandomFailure(req, res, next) {
  try {
    const failure = await failureService.getRandomFailure();
    if (!failure) {
      return res.status(404).json({ ok: false, error: 'No failures found' });
    }
    res.json({ ok: true, data: failure });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/failures/search — Search failures.
 */
export async function searchFailures(req, res, next) {
  try {
    const q = req.query.q || '';
    if (!q.trim()) {
      return res.status(400).json({ ok: false, error: 'Query is required' });
    }

    const failures = await failureService.searchFailures(q.trim());
    res.json({ ok: true, data: failures });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/failures/:code — Get a single failure.
 */
export async function getFailure(req, res, next) {
  try {
    const { code } = req.params;
    const failure = await failureService.getFailureByCode(code);

    if (!failure) {
      return res.status(404).json({ ok: false, error: 'Failure not found' });
    }

    res.json({ ok: true, data: failure });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/failures/:code/nearby — Get nearby failures.
 */
export async function getNearby(req, res, next) {
  try {
    const { code } = req.params;
    const radius = parseFloat(req.query.radius) || 500;

    const failures = await failureService.getNearbyFailures(code, radius);
    res.json({ ok: true, data: failures });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/failures/:code/reactions — Add a reaction.
 */
export async function addReaction(req, res, next) {
  try {
    const { code } = req.params;
    const { type } = req.body;

    if (!type || !['same', 'unexpected', 'thankYou'].includes(type)) {
      return res.status(400).json({ ok: false, error: 'Invalid reaction type' });
    }

    const failure = await failureService.addReaction(code, type);
    if (!failure) {
      return res.status(404).json({ ok: false, error: 'Failure not found' });
    }

    res.json({ ok: true, data: failure.reactions });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/failures/:code/likes — Add a like to a failure.
 */
export async function addLike(req, res, next) {
  try {
    const failure = await failureService.addLike(req.params.code);
    if (!failure) {
      return res.status(404).json({ ok: false, error: 'Failure not found' });
    }

    res.json({ ok: true, data: { likes: failure.likes } });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /api/failures/:code/likes — Remove a like from a failure.
 */
export async function removeLike(req, res, next) {
  try {
    const failure = await failureService.removeLike(req.params.code);
    if (!failure) {
      return res.status(404).json({ ok: false, error: 'Failure not found' });
    }

    res.json({ ok: true, data: { likes: Math.max(0, Number(failure.likes) || 0) } });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/failures/archive — Get all failures (paginated).
 */
export async function getArchive(req, res, next) {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = Math.min(parseInt(req.query.limit, 10) || 50, 100);

    const result = await failureService.getAllFailures(page, limit);
    res.json({ ok: true, data: result });
  } catch (err) {
    next(err);
  }
}
