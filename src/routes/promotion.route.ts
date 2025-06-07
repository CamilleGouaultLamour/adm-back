import { Router } from 'express';
import { findMany } from '../controllers/promotion.controller';

const router = Router();

router.get('/promotions', findMany);

export default router;
