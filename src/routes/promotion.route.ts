import { Router } from 'express';
import {
  addManyWithSemestresAndPeriodes,
  findMany,
  deleteOneById,
  updateOneById,
} from '../controllers/promotion.controller';
import { authenticateJWT } from '../middlewares/auth.middleware';

const router = Router();

/**
 * Protected routes (authentication required)
 */

router.get('/promotions', authenticateJWT, findMany);
router.post('/promotions', authenticateJWT, addManyWithSemestresAndPeriodes);
router.delete('/promotions/:id', authenticateJWT, deleteOneById);
router.put('/promotions/:id', authenticateJWT, updateOneById);

export default router;
