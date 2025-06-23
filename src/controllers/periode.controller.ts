import { Request, Response } from 'express';
import { PeriodeService } from '../services/periode.service';

export const updateOpeningDate = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    const periodeService = new PeriodeService();
    const updatedPeriode = await periodeService.updatePeriode(id);

    res.status(200).json(updatedPeriode);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({
        error:
          "Erreur lors de la mise à jour de la date d'ouverture de la période.",
      });
  }
};

export const getRecentModifiedPeriodesController = async (
  req: Request,
  res: Response
) => {
  try {
    const periodeService = new PeriodeService();
    const periodes = await periodeService.getRecentModifiedPeriodes();
    res.status(200).json(periodes);
  } catch (error) {
    console.error(
      'Erreur lors de la récupération des périodes modifiées récemment :',
      error
    );
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

export const getPeriodesById = async (req: Request, res: Response) => {
  try {
    const idPeriode = req.params.id;
    const periodeService = new PeriodeService();
    const periode = await periodeService.getPeriodeById(idPeriode);

    if (!periode) {
      res.status(404).json({ error: 'Période non trouvée' });
    }

    res.status(200).json(periode);
  } catch (error) {
    console.error('Erreur lors de la récupération de la période :', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
