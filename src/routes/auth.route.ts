import { Router } from 'express';
import { login } from '../controllers/auth.controller';
import {
  AuthenticatedRequest,
  authenticateJWT,
} from '../middlewares/auth.middleware';

const router = Router();

router.post('/login', login);

router.get('/check', authenticateJWT, (req: AuthenticatedRequest, res) => {
  res.json({ id: req.user.id, role: req.user.role });
});

export default router;
