import { Router } from 'express';
import {
  addManyWithSemestresAndPeriodes,
  findMany,
  deleteOneById,
  updateOneById,
} from '../controllers/promotion.controller';

const router = Router();

router.get('/promotions', findMany);
router.post('/promotions', addManyWithSemestresAndPeriodes);
router.delete('/promotions/:id', deleteOneById);
router.put('/promotions/:id', updateOneById);

export default router;
