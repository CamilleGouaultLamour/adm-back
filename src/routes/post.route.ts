import { Router } from 'express';
import { findAllByIdForum } from '../controllers/post.controller';

const router = Router();

router.get('/post/forum/:id', findAllByIdForum);

export default router;