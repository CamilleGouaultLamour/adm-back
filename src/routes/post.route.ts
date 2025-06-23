import { Router } from 'express';
import {
  findAllByIdForum,
  handleCreatePost,
  getTopLikedPostsByForumId,
} from '../controllers/post.controller';

const router = Router();

router.get('/posts/forums/:id', findAllByIdForum);
router.post('/posts/', handleCreatePost);
router.get('/posts/forums/top/:idForum', getTopLikedPostsByForumId);

export default router;
