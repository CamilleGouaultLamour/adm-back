import { PromotionService } from '../src/services/promotion.service';
import { PrismaService } from '../src/services/prisma.service';

jest.mock('../src/services/prisma.service');

describe('PromotionService', () => {
  let promotionService: PromotionService;

  beforeEach(() => {
    (PrismaService.getInstance as jest.Mock).mockReturnValue({
      promotion: {
        findMany: jest.fn(),
        createMany: jest.fn(),
        create: jest.fn(),
        delete: jest.fn(),
        update: jest.fn(),
        findUnique: jest.fn(),
      },
      post: {
        deleteMany: jest.fn(),
      },
      forum: {
        deleteMany: jest.fn(),
      },
      periode: {
        deleteMany: jest.fn(),
      },
      semestre: {
        deleteMany: jest.fn(),
      },
    });

    promotionService = new PromotionService();
  });

  it('doit retourner toutes les promotions', async () => {
    const promotions = [
      { id: '1', promotionName: 'L1' },
      { id: '2', promotionName: 'L2' },
    ];
    (
      promotionService['prisma'].promotion.findMany as unknown as jest.Mock
    ).mockResolvedValue(promotions);

    const result = await promotionService.findMany();

    expect(result).toEqual(promotions);
    expect(promotionService['prisma'].promotion.findMany).toHaveBeenCalled();
  });

  it('doit ajouter une promotion avec semestres et périodes', async () => {
    (
      promotionService['prisma'].promotion.create as unknown as jest.Mock
    ).mockResolvedValue({
      id: '1',
      nom: 'Promo A',
    });

    const data = {
      idUtilisateur: '1',
      promotionName: 'Promo A',
      semesters: [1, 2],
    };

    const result = await promotionService.addManyWithSemestresAndPeriodes(data);

    expect(result).toEqual({
      id: '1',
      nom: 'Promo A',
    });

    expect(promotionService['prisma'].promotion.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          nom: 'Promo A',
          idUtilisateur: '1',
        }),
      })
    );
  });

  it('doit supprimer une promotion par id', async () => {
    (
      promotionService['prisma'].post.deleteMany as unknown as jest.Mock
    ).mockResolvedValue({ count: 3 });
    (
      promotionService['prisma'].forum.deleteMany as unknown as jest.Mock
    ).mockResolvedValue({ count: 2 });
    (
      promotionService['prisma'].periode.deleteMany as unknown as jest.Mock
    ).mockResolvedValue({ count: 5 });
    (
      promotionService['prisma'].promotion.delete as unknown as jest.Mock
    ).mockResolvedValue({ id: '1' });

    const result = await promotionService.deleteOneById('1');

    expect(result).toEqual({ id: '1' });
    expect(promotionService['prisma'].post.deleteMany).toHaveBeenCalled();
    expect(promotionService['prisma'].forum.deleteMany).toHaveBeenCalled();
    expect(promotionService['prisma'].periode.deleteMany).toHaveBeenCalled();
    expect(promotionService['prisma'].promotion.delete).toHaveBeenCalledWith({
      where: { id: '1' },
    });
  });

  it('doit mettre à jour une promotion par id', async () => {
    (
      promotionService['prisma'].promotion.findUnique as unknown as jest.Mock
    ).mockResolvedValue({
      id: '1',
      semestres: [],
    });

    (
      promotionService['prisma'].promotion.update as unknown as jest.Mock
    ).mockResolvedValue({
      id: '1',
      semestres: [1, 2],
    });

    const result = await promotionService.updateOneById('1', [1, 2]);

    expect(result).toEqual({
      id: '1',
      semestres: [],
    });

    expect(
      promotionService['prisma'].promotion.findUnique
    ).toHaveBeenCalledWith({
      where: { id: '1' },
      include: {
        semestres: {
          include: {
            periodes: {
              orderBy: { numero: 'asc' },
            },
          },
          orderBy: { numero: 'asc' },
        },
      },
    });

    expect(
      promotionService['prisma'].promotion.findUnique
    ).toHaveBeenCalledWith({
      where: { id: '1' },
      include: {
        semestres: {
          include: {
            periodes: {
              orderBy: { numero: 'asc' },
            },
          },
          orderBy: { numero: 'asc' },
        },
      },
    });
  });
});
