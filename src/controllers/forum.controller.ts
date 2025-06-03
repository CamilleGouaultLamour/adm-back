import { Request, Response } from 'express';
import { ForumService } from '../services/forum.service';
import { PostService } from '../services/post.service';

export const findAllByIdPeriode = async (req: Request, res: Response) => {

    const forumService = new ForumService();

    try {
        const { id } = req.params;
        const forums = await forumService.findAllByIdPeriode(id);
        res.status(200).json(forums);
    } catch (error) {
        console.error('Error fetching forums:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const deleteById = async (req: Request, res: Response) => {

    const postService = new PostService();
    const forumService = new ForumService();

    try {
        const { id } = req.params;
        await postService.deleteAllByIdForum(id);
        await forumService.deleteById(id);
        res.status(200).json({ message: 'Forum and any related posts deleted successfully' });
    } catch (error) {
        console.error('Error deleting forum:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};