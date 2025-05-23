import { Request, Response } from 'express';
import { PostService } from '../services/post.service';

export const findAllByIdForum = async (req: Request, res: Response) => {

    const postService = new PostService();

    try {
        const { id } = req.params;
        const forums = await postService.findAllByIdForum(id);
        res.status(200).json(forums);
    } catch (error) {
        console.error('Error fetching forums:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};