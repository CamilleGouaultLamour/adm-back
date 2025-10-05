// routes/ia.route.ts
import { Router } from 'express';
import { generateSummary } from '../controllers/ia.controller';
import { authenticateJWT } from '../middlewares/auth.middleware';

const router = Router();

/**
 * Protected routes (authentication required)
 */

router.post('/ia/generate-summary', authenticateJWT, generateSummary);

export default router;
