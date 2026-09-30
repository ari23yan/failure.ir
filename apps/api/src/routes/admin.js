import { Router } from 'express';
import * as adminController from '../controllers/adminController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// Public login route
router.post('/login', adminController.login);

// Protected routes
router.get('/failures', requireAuth, adminController.getModerationQueue);
router.patch('/failures/:id', requireAuth, adminController.updateFailure);
router.delete('/failures/:id', requireAuth, adminController.deleteFailure);
router.get('/reports', requireAuth, adminController.getReports);
router.patch('/reports/:id', requireAuth, adminController.updateReport);

export default router;
