import { Router } from 'express';
import { asyncHandler } from '../../middleware/error.js';
import * as controller from './controller.js';

const router = Router();
router.post('/generate', asyncHandler(controller.generate));
router.get('/performance', asyncHandler(controller.performance));
router.get('/:quizId', asyncHandler(controller.getOne));
router.post('/:quizId/submit', asyncHandler(controller.submit));

export default router;
