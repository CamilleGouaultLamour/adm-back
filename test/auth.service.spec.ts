import { AuthService } from '../src/services/auth.service';
import { PrismaService } from '../src/services/prisma.service';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

jest.mock('../src/services/prisma.service');
jest.mock('bcrypt');
jest.mock('jsonwebtoken');

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(() => {
    (PrismaService.getInstance as jest.Mock).mockReturnValue({
      utilisateur: {
        findFirst: jest.fn(),
      },
    });

    (bcrypt.compare as jest.Mock).mockReset();
    (jwt.sign as jest.Mock).mockReset();

    authService = new AuthService();
  });

  it('doit générer un token si mot de passe correct', async () => {
    const fakeUser = { id: 'user1', password: 'hashedPassword' };
    const fakeToken = 'jwtToken';

    (
      authService['prisma'].utilisateur.findFirst as unknown as jest.Mock
    ).mockResolvedValue(fakeUser);
    (bcrypt.compare as jest.Mock).mockResolvedValue(true);
    (jwt.sign as jest.Mock).mockReturnValue(fakeToken);

    process.env.JWT_SECRET = 'secretTest';

    const token = await authService.login('password123');

    expect(token).toBe(fakeToken);
    expect(authService['prisma'].utilisateur.findFirst).toHaveBeenCalled();
    expect(bcrypt.compare).toHaveBeenCalledWith(
      'password123',
      fakeUser.password
    );
    expect(jwt.sign).toHaveBeenCalledWith(
      { id: fakeUser.id, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '3h' }
    );
  });

  it('doit lever une erreur si aucun utilisateur trouvé', async () => {
    (
      authService['prisma'].utilisateur.findFirst as unknown as jest.Mock
    ).mockResolvedValue(null);

    await expect(authService.login('password123')).rejects.toThrow(
      'Aucun utilisateur trouvé'
    );
  });

  it('doit lever une erreur si mot de passe incorrect', async () => {
    const fakeUser = { id: 'user1', password: 'hashedPassword' };

    (
      authService['prisma'].utilisateur.findFirst as unknown as jest.Mock
    ).mockResolvedValue(fakeUser);
    (bcrypt.compare as jest.Mock).mockResolvedValue(false);

    await expect(authService.login('wrongPassword')).rejects.toThrow(
      'Mot de passe incorrect'
    );
  });
});
