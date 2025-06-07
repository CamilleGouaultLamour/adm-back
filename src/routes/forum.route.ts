import { Router } from 'express';
import {
  deleteById,
  findAll,
  findAllByIdPeriode,
  addMany,
} from '../controllers/forum.controller';

const router = Router();

router.get('/forums', findAll);
router.get('/forums/periodes/:id', findAllByIdPeriode);
router.delete('/forums/:id', deleteById);
router.post('/forums', addMany);

export default router;
