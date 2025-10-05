import { Router } from 'express';
import { login } from '../controllers/auth.controller';
import {
  AuthenticatedRequest,
  authenticateJWT,
} from '../middlewares/auth.middleware';

const router = Router();

/**
 * Public routes (no authentication required)
 */

router.post('/login', login);
router.get('/check', authenticateJWT, (req: AuthenticatedRequest, res) => {
  if (!req.user) {
    res.status(401).json({ message: 'Le token fourni est invalide.' });
    return;
  }
  res.json({ id: req.user.id, role: req.user.role });
});

export default router;
