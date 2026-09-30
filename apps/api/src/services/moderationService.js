import Failure from '../models/Failure.js';
import Report from '../models/Report.js';

/**
 * Get failures for admin moderation.
 */
export async function getModerationQueue({ status, category, page = 1, limit = 20 }) {
  const query = {};
  if (status) query.status = status;
  if (category) query.category = category;

  const skip = (page - 1) * limit;
  const failures = await Failure.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .lean();

  const total = await Failure.countDocuments(query);

  return { failures, total, page, totalPages: Math.ceil(total / limit) };
}

/**
 * Update failure status (approve, reject, archive).
 */
export async function updateFailureStatus(id, status) {
  const update = { status };
  if (status === 'approved') {
    update.approvedAt = new Date();
  }

  const failure = await Failure.findByIdAndUpdate(id, update, { new: true }).lean();
  return failure;
}

/**
 * Edit a failure.
 */
export async function editFailure(id, data) {
  const allowedFields = ['title', 'story', 'category', 'tags', 'year', 'age', 'unresolvedStatus'];
  const update = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      update[field] = data[field];
    }
  }

  if (data.author !== undefined) {
    update.author = data.author;
  }

  const failure = await Failure.findByIdAndUpdate(id, update, { new: true }).lean();
  return failure;
}

/**
 * Delete a failure.
 */
export async function deleteFailure(id) {
  await Failure.findByIdAndDelete(id);
}

/**
 * Get all reports.
 */
export async function getReports({ status, page = 1, limit = 20 }) {
  const query = {};
  if (status) query.status = status;

  const skip = (page - 1) * limit;
  const reports = await Report.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .lean();

  const total = await Report.countDocuments(query);

  return { reports, total, page, totalPages: Math.ceil(total / limit) };
}

/**
 * Update report status.
 */
export async function updateReportStatus(id, status) {
  const report = await Report.findByIdAndUpdate(id, { status }, { new: true }).lean();
  return report;
}
