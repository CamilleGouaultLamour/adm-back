import { Router } from 'express';
import {
  findAllByIdForum,
  handleCreatePost,
  getTopLikedPostsByForumId,
} from '../controllers/post.controller';
import { authenticateJWT } from '../middlewares/auth.middleware';
import {
  createPostLimiter,
  createPostSpeedLimiter,
} from '../middlewares/post-rate-limit.middleware';

const router = Router();

/**
 * Public routes (no authentication required)
 */

router.get('/posts/forums/:id', findAllByIdForum);
router.post('/posts/', createPostSpeedLimiter, createPostLimiter, handleCreatePost);
router.get('/posts/forums/top/:idForum', getTopLikedPostsByForumId);

export default router;
