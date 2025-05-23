import { Router } from 'express';
import { findAllByIdPeriode } from '../controllers/forum.controller';

const router = Router();

router.get('/forums/periodes/:id', findAllByIdPeriode);

export default router;