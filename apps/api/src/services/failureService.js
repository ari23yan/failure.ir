import Failure from '../models/Failure.js';
import { generateCode } from './codeService.js';
import { generatePosition } from './positionService.js';

/**
 * Create a new failure submission.
 */
export async function createFailure(data) {
  const code = await generateCode();
  const position = generatePosition(code);

  const failure = new Failure({
    code,
    title: data.title.trim(),
    story: data.story.trim(),
    author: {
      isAnonymous: data.isAnonymous !== false,
      name: data.isAnonymous ? null : (data.name || '').trim() || null,
    },
    category: data.category || 'other',
    tags: (data.tags || []).map((t) => t.trim()).filter(Boolean),
    year: data.year || null,
    age: data.age || null,
    status: 'pending',
    position,
  });

  await failure.save();
  return failure;
}

/**
 * Get failures within a viewport.
 */
export async function getFailuresInViewport({ x, y, width, height, status = 'approved' }) {
  const failures = await Failure.find({
    status,
    'position.x': { $gte: x, $lte: x + width },
    'position.y': { $gte: y, $lte: y + height },
  })
    .select('code title author category position reactions unresolvedStatus createdAt')
    .limit(500)
    .lean();

  return failures;
}

/**
 * Get a single failure by code.
 */
export async function getFailureByCode(code) {
  const failure = await Failure.findOne({ code, status: 'approved' }).lean();
  return failure;
}

/**
 * Get a random approved failure.
 */
export async function getRandomFailure() {
  const count = await Failure.countDocuments({ status: 'approved' });
  if (count === 0) return null;

  const random = Math.floor(Math.random() * count);
  const failure = await Failure.findOne({ status: 'approved' })
    .skip(random)
    .lean();

  return failure;
}

/**
 * Get failures near a position.
 */
export async function getNearbyFailures(code, radius = 500) {
  const current = await Failure.findOne({ code, status: 'approved' }).lean();
  if (!current) return [];

  const failures = await Failure.find({
    status: 'approved',
    code: { $ne: code },
    'position.x': {
      $gte: current.position.x - radius,
      $lte: current.position.x + radius,
    },
    'position.y': {
      $gte: current.position.y - radius,
      $lte: current.position.y + radius,
    },
  })
    .select('code title author category position createdAt')
    .limit(20)
    .lean();

  return failures;
}

/**
 * Search failures by code or text.
 */
export async function searchFailures(query) {
  const failures = await Failure.find({
    status: 'approved',
    $or: [
      { code: { $regex: query, $options: 'i' } },
      { title: { $regex: query, $options: 'i' } },
    ],
  })
    .select('code title author category position createdAt')
    .limit(50)
    .lean();

  return failures;
}

/**
 * Get failures by category.
 */
export async function getFailuresByCategory(category, limit = 50) {
  const failures = await Failure.find({ status: 'approved', category })
    .select('code title author category position createdAt')
    .limit(limit)
    .lean();

  return failures;
}

/**
 * Get failures by year.
 */
export async function getFailuresByYear(year) {
  const failures = await Failure.find({ status: 'approved', year })
    .select('code title author category position createdAt')
    .limit(50)
    .lean();

  return failures;
}

/**
 * Add a reaction to a failure.
 */
export async function addReaction(code, reactionType) {
  const update = {};
  update[`reactions.${reactionType}`] = 1;

  const failure = await Failure.findOneAndUpdate(
    { code, status: 'approved' },
    { $inc: update },
    { new: true }
  ).lean();

  return failure;
}

/**
 * Add a like to an approved failure.
 */
export async function addLike(code) {
  const failure = await Failure.findOneAndUpdate(
    { code, status: 'approved' },
    { $inc: { likes: 1 } },
    { new: true, projection: { likes: 1 } }
  ).lean();

  return failure;
}

/**
 * Remove a like from an approved failure without allowing a negative count.
 */
export async function removeLike(code) {
  const failure = await Failure.findOneAndUpdate(
    { code, status: 'approved', likes: { $gt: 0 } },
    { $inc: { likes: -1 } },
    { new: true, projection: { likes: 1 } }
  ).lean();

  if (failure) return failure;

  return Failure.findOne({ code, status: 'approved' }).select('likes').lean();
}

/**
 * Get all approved failures (for archive view).
 */
export async function getAllFailures(page = 1, limit = 50) {
  const skip = (page - 1) * limit;
  const failures = await Failure.find({ status: 'approved' })
    .select('code title story author category position year likes createdAt')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .lean();

  const failuresWithMapPositions = failures.map((failure) => ({
    ...failure,
    mapPosition: generatePosition(failure.code),
  }));

  const total = await Failure.countDocuments({ status: 'approved' });

  return { failures: failuresWithMapPositions, total, page, totalPages: Math.ceil(total / limit) };
}
