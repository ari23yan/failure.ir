import { Router } from 'express';
import * as failureController from '../controllers/failureController.js';
import * as reportController from '../controllers/reportController.js';
import { submitLimiter, reportLimiter } from '../middleware/rateLimit.js';

const router = Router();

// Public routes
router.get('/', failureController.getFailures);
router.get('/random', failureController.getRandomFailure);
router.get('/search', failureController.searchFailures);
router.get('/archive', failureController.getArchive);
router.get('/:code', failureController.getFailure);
router.get('/:code/nearby', failureController.getNearby);
router.post('/', submitLimiter, failureController.submitFailure);
router.post('/:code/reactions', failureController.addReaction);
router.post('/:code/report', reportLimiter, reportController.reportFailure);

export default router;
