import { Router } from 'express';
import { updateOpeningDate, getRecentModifiedPeriodesController } from '../controllers/periode.controller';

const router = Router();

router.patch('/periode/updateOpeningDate/:id', updateOpeningDate);
router.get('/periode/last', getRecentModifiedPeriodesController);

export default router;