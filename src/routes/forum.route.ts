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

const router = Router();

router.get('/forums', findAll);
router.get('/forums/:id', findForumById);
router.get('/forums/periodes/:id', findAllByIdPeriode);
router.delete('/forums/:id', deleteById);
router.post('/forums', addMany);
router.get('/forums/:id/resume', getResume);
router.post('/forums/:id/resume', updateResume);

export default router;
