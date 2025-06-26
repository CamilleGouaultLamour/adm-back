import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';

export const login = async (req: Request, res: Response): Promise<void> => {
  const authService = new AuthService();
  try {
    const { password } = req.body;
    if (!password) {
      res.status(400).json({ message: 'Mot de passe requis' });
      return;
    }
    const token = await authService.login(password);
    res.status(200).json({ message: 'Authentification réussie', token: token });
  } catch (error: any) {
    const message = error.message || 'Erreur serveur';
    const code =
      message === 'Mot de passe incorrect' ||
      message === 'Aucun utilisateur trouvé'
        ? 401
        : 500;
    res.status(code).json({ message });
  }
};
