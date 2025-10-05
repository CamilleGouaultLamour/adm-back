import { Router } from 'express';
import {
  deleteById,
  findAll,
  findAllByIdPeriode,
  addMany,
  getResume,
  updateResume,
  findForumById,
} from '../controllers/forum.controller';
import { authenticateJWT } from '../middlewares/auth.middleware';

const router = Router();

/**
 * Public routes (no authentication required)
 */

router.get('/forums/:id', findForumById);
router.get('/forums/periodes/:id', findAllByIdPeriode);
router.get('/forums/:id/resume', getResume);

/**
 * Protected routes (authentication required)
 */
router.get('/forums', authenticateJWT, findAll);
router.delete('/forums/:id', authenticateJWT, deleteById);
router.post('/forums', authenticateJWT, addMany);
router.post('/forums/:id/resume', authenticateJWT, updateResume);

export default router;
