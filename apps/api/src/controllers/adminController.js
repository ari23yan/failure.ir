import * as moderationService from '../services/moderationService.js';
import AdminUser from '../models/AdminUser.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import { FAILURE_STATUSES } from '@failure-ir/shared';

/**
 * POST /api/admin/login — Admin login.
 */
export async function login(req, res, next) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ ok: false, error: 'Username and password required' });
    }

    if (username === env.ADMIN_USERNAME && env.ADMIN_PASSWORD_HASH) {
      const valid = await bcrypt.compare(password, env.ADMIN_PASSWORD_HASH);
      if (!valid) {
        return res.status(401).json({ ok: false, error: 'Invalid credentials' });
      }

      const token = jwt.sign({ sub: `env:${username}`, username }, env.JWT_SECRET, {
        expiresIn: '24h',
      });
      return res.json({ ok: true, data: { token } });
    }

    const admin = await AdminUser.findOne({ username });
    if (!admin) {
      return res.status(401).json({ ok: false, error: 'Invalid credentials' });
    }

    const valid = await admin.comparePassword(password);
    if (!valid) {
      return res.status(401).json({ ok: false, error: 'Invalid credentials' });
    }

    const token = jwt.sign({ sub: admin._id, username: admin.username }, env.JWT_SECRET, {
      expiresIn: '24h',
    });

    res.json({ ok: true, data: { token } });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/admin/failures — Get moderation queue.
 */
export async function getModerationQueue(req, res, next) {
  try {
    const { status, category, q, page, limit } = req.query;
    const result = await moderationService.getModerationQueue({
      status,
      category,
      query: typeof q === 'string' ? q.trim().slice(0, 100) : '',
      page: parseInt(page, 10) || 1,
      limit: Math.min(parseInt(limit, 10) || 20, 100),
    });

    res.json({ ok: true, data: result });
  } catch (err) {
    next(err);
  }
}

/**
 * PATCH /api/admin/failures/:id — Update failure status or content.
 */
export async function updateFailure(req, res, next) {
  try {
    const { id } = req.params;
    const { status, ...editData } = req.body;

    let failure;
    if (status) {
      if (!FAILURE_STATUSES.includes(status)) {
        return res.status(400).json({ ok: false, error: 'Invalid failure status' });
      }
      failure = await moderationService.updateFailureStatus(id, status);
    } else {
      failure = await moderationService.editFailure(id, editData);
    }

    if (!failure) {
      return res.status(404).json({ ok: false, error: 'Failure not found' });
    }

    res.json({ ok: true, data: failure });
  } catch (err) {
    if (err.status) return res.status(err.status).json({ ok: false, error: err.message });
    next(err);
  }
}

/**
 * DELETE /api/admin/failures/:id — Delete a failure.
 */
export async function deleteFailure(req, res, next) {
  try {
    const { id } = req.params;
    const failure = await moderationService.deleteFailure(id);
    if (!failure) return res.status(404).json({ ok: false, error: 'Failure not found' });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/admin/reports — Get all reports.
 */
export async function getReports(req, res, next) {
  try {
    const { status, page, limit } = req.query;
    const result = await moderationService.getReports({
      status,
      page: parseInt(page, 10) || 1,
      limit: Math.min(parseInt(limit, 10) || 20, 100),
    });

    res.json({ ok: true, data: result });
  } catch (err) {
    next(err);
  }
}

/**
 * PATCH /api/admin/reports/:id — Update report status.
 */
export async function updateReport(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['reviewed', 'dismissed'].includes(status)) {
      return res.status(400).json({ ok: false, error: 'Invalid report status' });
    }

    const report = await moderationService.updateReportStatus(id, status);
    if (!report) {
      return res.status(404).json({ ok: false, error: 'Report not found' });
    }

    res.json({ ok: true, data: report });
  } catch (err) {
    next(err);
  }
}
