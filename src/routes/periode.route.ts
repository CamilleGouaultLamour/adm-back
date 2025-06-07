import { Router } from 'express';
import {
  updateOpeningDate,
  getRecentModifiedPeriodesController,
} from '../controllers/periode.controller';

const router = Router();

router.patch('/periodes/updateOpeningDate/:id', updateOpeningDate);
router.get('/periodes/last', getRecentModifiedPeriodesController);

export default router;
