import { Request, Response } from 'express';
import { PromotionService } from "../services/promotion.service";

export const findMany = async (req: Request, res: Response) => {

    const promotionService = new PromotionService();

    try {
        const forums = await promotionService.findMany();
        res.status(200).json(forums);
    } catch (error) {
        console.error('Error fetching forums:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};