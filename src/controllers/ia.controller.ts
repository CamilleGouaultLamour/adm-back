// controllers/ia.controller.ts
import { Request, Response } from 'express';
import { IAService } from '../services/ia.service';

export const generateSummary = async (req: Request, res: Response) => {
  const { messages } = req.body;

  if (!Array.isArray(messages) || messages.some((msg) => typeof msg !== 'string')) {
    res.status(400).json({ message: 'Le champ "messages" doit être un tableau d' });
  }

  const iaService = new IAService();

  try {
    const summary = await iaService.generateSummaryFromIA(messages);
    res.status(200).json({ summary });
  } catch (error) {
    console.error('Erreur lors de la génération du résumé IA :', error);
    res.status(500).json({ message: 'Erreur serveur pendant la génération du résumé IA' });
  }
};
