import { Router } from 'express';

import * as adminController from '../controllers/adminController.js';
import * as categoryController from '../controllers/categoryController.js';

import { requireAuth } from '../middleware/auth.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Admin authentication and moderation
 */

/**
 * @swagger
 * /api/admin/login:
 *   post:
 *     summary: Admin login
 *     tags: [Admin]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: admin
 *               password:
 *                 type: string
 *                 format: password
 *                 example: password
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */
router.post('/login', adminController.login);

/**
 * @swagger
 * /api/admin/failures:
 *   get:
 *     summary: Get moderation queue
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Moderation queue
 *       401:
 *         description: Unauthorized
 */
router.get(
  '/failures',
  requireAuth,
  adminController.getModerationQueue
);

/**
 * @swagger
 * /api/admin/failures/{id}:
 *   patch:
 *     summary: Update a failure
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Failure ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Failure updated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Failure not found
 */
router.patch(
  '/failures/:id',
  requireAuth,
  adminController.updateFailure
);

router.post('/categories', requireAuth, categoryController.createCategory);
router.get('/categories', requireAuth, categoryController.getAdminCategories);
router.delete('/categories/:key', requireAuth, categoryController.deleteCategory);

/**
 * @swagger
 * /api/admin/failures/{id}:
 *   delete:
 *     summary: Delete a failure
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Failure ID
 *     responses:
 *       200:
 *         description: Failure deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Failure not found
 */
router.delete(
  '/failures/:id',
  requireAuth,
  adminController.deleteFailure
);

/**
 * @swagger
 * /api/admin/reports:
 *   get:
 *     summary: Get reports
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of reports
 *       401:
 *         description: Unauthorized
 */
router.get(
  '/reports',
  requireAuth,
  adminController.getReports
);

/**
 * @swagger
 * /api/admin/reports/{id}:
 *   patch:
 *     summary: Update a report
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Report ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Report updated successfully
 *       401:
 *         description: Unauthorized
 */
router.patch(
  '/reports/:id',
  requireAuth,
  adminController.updateReport
);

export default router;
