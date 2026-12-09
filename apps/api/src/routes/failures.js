import { Router } from 'express';

import * as failureController from '../controllers/failureController.js';
import * as reportController from '../controllers/reportController.js';

import {
  submitLimiter,
  reportLimiter,
} from '../middleware/rateLimit.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Failures
 *   description: Failure management
 */

/**
 * @swagger
 * /api/failures:
 *   get:
 *     summary: Get failures
 *     tags: [Failures]
 *     responses:
 *       200:
 *         description: List of failures
 */
router.get('/', failureController.getFailures);

/**
 * @swagger
 * /api/failures/random:
 *   get:
 *     summary: Get a random failure
 *     tags: [Failures]
 *     responses:
 *       200:
 *         description: Random failure
 */
router.get('/random', failureController.getRandomFailure);

/**
 * @swagger
 * /api/failures/search:
 *   get:
 *     summary: Search failures
 *     tags: [Failures]
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *     responses:
 *       200:
 *         description: Search results
 */
router.get('/search', failureController.searchFailures);

/**
 * @swagger
 * /api/failures/archive:
 *   get:
 *     summary: Get archived failures
 *     tags: [Failures]
 *     responses:
 *       200:
 *         description: Archived failures
 */
router.get('/archive', failureController.getArchive);

/**
 * @swagger
 * /api/failures/{code}:
 *   get:
 *     summary: Get a failure by code
 *     tags: [Failures]
 *     parameters:
 *       - in: path
 *         name: code
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Failure details
 *       404:
 *         description: Failure not found
 */
router.get('/:code', failureController.getFailure);

/**
 * @swagger
 * /api/failures/{code}/nearby:
 *   get:
 *     summary: Get nearby failures
 *     tags: [Failures]
 *     parameters:
 *       - in: path
 *         name: code
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Nearby failures
 */
router.get('/:code/nearby', failureController.getNearby);

/**
 * @swagger
 * /api/failures:
 *   post:
 *     summary: Submit a new failure
 *     tags: [Failures]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Failure submitted successfully
 *       400:
 *         description: Invalid request
 */
router.post(
  '/',
  submitLimiter,
  failureController.submitFailure
);

/**
 * @swagger
 * /api/failures/{code}/reactions:
 *   post:
 *     summary: Add a reaction to a failure
 *     tags: [Failures]
 *     parameters:
 *       - in: path
 *         name: code
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Reaction added successfully
 */
router.post(
  '/:code/reactions',
  failureController.addReaction
);

/**
 * @swagger
 * /api/failures/{code}/likes:
 *   post:
 *     summary: Add a like to a failure
 *     tags: [Failures]
 *     parameters:
 *       - in: path
 *         name: code
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Like added successfully
 *       404:
 *         description: Failure not found
 */
router.post('/:code/likes', failureController.addLike);
router.delete('/:code/likes', failureController.removeLike);

/**
 * @swagger
 * /api/failures/{code}/report:
 *   post:
 *     summary: Report a failure
 *     tags: [Failures]
 *     parameters:
 *       - in: path
 *         name: code
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Failure reported successfully
 */
router.post(
  '/:code/report',
  reportLimiter,
  reportController.reportFailure
);

export default router;
