import { Request, Response } from 'express';
import { PromotionService } from '../services/promotion.service';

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

export const addManyWithSemestresAndPeriodes = async (
  req: Request,
  res: Response
) => {
  const promotionService = new PromotionService();
  const { idUtilisateur, promotionName, semesters } = req.body;

  if (
    !idUtilisateur ||
    !semesters ||
    !promotionName ||
    !Array.isArray(semesters)
  ) {
    res.status(400).json({ message: 'Invalid request data' });
  } else {
    try {
      const promotions = await promotionService.addManyWithSemestresAndPeriodes(
        {
          idUtilisateur,
          promotionName,
          semesters,
        }
      );
      res.status(201).json(promotions);
    } catch (error) {
      console.error('Error creating promotions:', error);
      res.status(500).json({ message: 'Failed to create promotions' });
    }
  }
  return;
};

export const deleteOneById = async (req: Request, res: Response) => {
  const promotionService = new PromotionService();
  const { id } = req.params;
  console.log(id);

  if (!id) {
    res.status(400).json({ message: 'Invalid promotion ID' });
    return;
  }

  try {
    await promotionService.deleteOneById(id);
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting promotion:', error);
    res.status(500).json({ message: 'Failed to delete promotion' });
  }
};

export const updateOneById = async (req: Request, res: Response) => {
  const promotionService = new PromotionService();
  const { id } = req.params;
  const { semestres } = req.body;

  if (!id || !semestres || !Array.isArray(semestres)) {
    res.status(400).json({ message: 'Invalid request data' });
    return;
  }

  try {
    const updatedPromotion = await promotionService.updateOneById(
      id,
      semestres
    );
    res.status(200).json(updatedPromotion);
  } catch (error) {
    console.error('Error updating promotion:', error);
    res.status(500).json({ message: 'Failed to update promotion' });
  }
  return;
};
