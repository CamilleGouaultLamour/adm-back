import { Router } from 'express';
import {
  findAllByIdForum,
  handleCreatePost,
} from '../controllers/post.controller';

const router = Router();

router.get('/posts/forums/:id', findAllByIdForum);
router.post('/posts/', handleCreatePost);

export default router;
