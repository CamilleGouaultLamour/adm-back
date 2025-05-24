import {PrismaClient} from '@prisma/client';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export class AuthService {

  private prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient();
  }

  async login(password: string): Promise<string> {
    const user = await this.prisma.utilisateur.findFirst();

    if (!user) {
      throw new Error('Aucun utilisateur trouvé');
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      throw new Error('Mot de passe incorrect');
    }

    return jwt.sign(
      {id: user.id, role: 'admin'},
      process.env.JWT_SECRET!,
      {expiresIn: '1h'}
    );
  }
}
