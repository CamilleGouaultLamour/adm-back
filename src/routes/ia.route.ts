// routes/ia.route.ts
import { Router } from 'express';
import { generateSummary } from '../controllers/ia.controller';

const router = Router();

router.post('/ia/generate-summary', generateSummary);

export default router;
