import { Router } from 'express';
import { findAllByIdForum, handleCreatePost } from '../controllers/post.controller';

const router = Router();

router.get('/post/forum/:id', findAllByIdForum);
router.post('/post/forum', handleCreatePost);

export default router;