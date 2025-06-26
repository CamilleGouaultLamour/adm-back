import { PrismaService } from '../src/services/prisma.service';
import { PrismaClient } from '@prisma/client';

describe('PrismaService (Singleton)', () => {
  afterEach(() => {
    (PrismaService as any).instance = undefined;
  });

  it('doit créer une seule instance de PrismaClient', () => {
    const prisma1 = PrismaService.getInstance();
    const prisma2 = PrismaService.getInstance();

    expect(typeof prisma1).toBe('object');
    expect(typeof prisma1.$connect).toBe('function');
    expect(prisma1).toBe(prisma2);
  });

  it("doit réinitialiser l'instance entre les tests", () => {
    const prisma1 = PrismaService.getInstance();
    (PrismaService as any).instance = undefined;
    const prisma2 = PrismaService.getInstance();

    expect(typeof prisma2).toBe('object');
    expect(typeof prisma2.$connect).toBe('function');
    expect(prisma2).not.toBe(prisma1);
  });
});
