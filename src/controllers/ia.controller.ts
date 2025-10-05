import { Request, Response } from 'express';
import { IAService } from '../services/ia.service';

export const generateSummary = async (req: Request, res: Response) => {
  const { forumId } = req.body;

  const iaService = new IAService();

  try {
    const summary = await iaService.generateSummaryFromIA(forumId);
    res.status(200).json({ summary });
  } catch (error) {
    console.error('Erreur lors de la génération du résumé IA :', error);
    res
      .status(500)
      .json({ message: 'Erreur serveur pendant la génération du résumé IA' });
  }
};
