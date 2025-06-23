import { Router } from 'express';
import {
  updateOpeningDate,
  getRecentModifiedPeriodesController,
  getPeriodesById
} from '../controllers/periode.controller';

const router = Router();

router.patch('/periodes/updateOpeningDate/:id', updateOpeningDate);
router.get('/periodes/last', getRecentModifiedPeriodesController);
router.get('/periodes/:id', getPeriodesById)

export default router;
