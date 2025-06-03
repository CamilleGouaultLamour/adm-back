import { Router } from 'express';
import { deleteById, findAllByIdPeriode } from '../controllers/forum.controller';

const router = Router();

router.get('/forums/periodes/:id', findAllByIdPeriode);
router.delete('/forums/:id', deleteById);

export default router;