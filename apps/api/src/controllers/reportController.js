import Report from '../models/Report.js';
import { validateReport } from '@failure-ir/shared';

/**
 * POST /api/failures/:code/report — Report a failure.
 */
export async function reportFailure(req, res, next) {
  try {
    const { code } = req.params;
    const { valid, errors } = validateReport(req.body);

    if (!valid) {
      return res.status(400).json({ ok: false, errors });
    }

    const report = new Report({
      failureCode: code,
      reason: req.body.reason,
      details: req.body.details || null,
    });

    await report.save();
    res.status(201).json({ ok: true, data: { id: report._id } });
  } catch (err) {
    next(err);
  }
}
