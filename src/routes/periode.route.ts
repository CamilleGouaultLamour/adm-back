import { Router } from 'express';
import {
  updateOpeningDate,
  getRecentModifiedPeriodesController,
  getPeriodesById,
} from '../controllers/periode.controller';
import { authenticateJWT } from '../middlewares/auth.middleware';

const router = Router();

/**
 * Protected routes (authentication required)
 */

router.patch(
  '/periodes/updateOpeningDate/:id',
  authenticateJWT,
  updateOpeningDate
);
router.get(
  '/periodes/last',
  authenticateJWT,
  getRecentModifiedPeriodesController
);
router.get('/periodes/:id', authenticateJWT, getPeriodesById);

export default router;
