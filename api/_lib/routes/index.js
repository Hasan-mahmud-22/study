import { Router } from 'express';
import quizRoutes from '../modules/tests/routes.js';

const router = Router();
router.get('/health', (req, res) => res.json({ status: 'ok', service: 'studybridge-api' }));
router.use('/quiz', quizRoutes);
export default router;
