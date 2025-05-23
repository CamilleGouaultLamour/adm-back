import { Request, Response } from 'express';
import { ForumService } from '../services/forum.service';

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