import { PeriodeService } from '../src/services/periode.service';
import { PrismaService } from '../src/services/prisma.service';

jest.mock('../src/services/prisma.service');

describe('PeriodeService', () => {
  let periodeService: PeriodeService;

  beforeEach(() => {
    (PrismaService.getInstance as jest.Mock).mockReturnValue({
      periode: {
        update: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
      },
    });

    periodeService = new PeriodeService();
  });

  it('doit mettre à jour une période', async () => {
    const updatedPeriode = { id: '1', lastOpening: new Date() };

    (
      periodeService['prisma'].periode.update as unknown as jest.Mock
    ).mockResolvedValue(updatedPeriode);

    const result = await periodeService.updatePeriode('1');

    expect(result).toEqual(updatedPeriode);
    expect(periodeService['prisma'].periode.update).toHaveBeenCalledWith({
      where: { id: '1' },
      data: { lastOpening: expect.any(Date) },
    });
  });

  it('doit retourner les périodes récemment modifiées', async () => {
    const periodes = [{ id: '1' }, { id: '2' }];
    (
      periodeService['prisma'].periode.findMany as unknown as jest.Mock
    ).mockResolvedValue(periodes);

    const result = await periodeService.getRecentModifiedPeriodes();

    expect(result).toEqual(periodes);
    expect(periodeService['prisma'].periode.findMany).toHaveBeenCalledWith({
      where: {
        lastOpening: { not: null },
      },
      orderBy: { lastOpening: 'desc' },
      take: 5,
      select: {
        id: true,
        lastOpening: true,
        numero: true,
        semestre: {
          select: {
            numero: true,
            promotion: {
              select: {
                nom: true,
              },
            },
          },
        },
      },
    });
  });

  it('doit retrouver une période par id', async () => {
    const periode = { id: '1', lastOpening: new Date(), numero: 1 };
    (
      periodeService['prisma'].periode.findUnique as unknown as jest.Mock
    ).mockResolvedValue(periode);

    const result = await periodeService.getPeriodeById('1');

    expect(result).toEqual(periode);
    expect(periodeService['prisma'].periode.findUnique).toHaveBeenCalledWith({
      where: { id: '1' },
      select: {
        id: true,
        lastOpening: true,
        numero: true,
        semestre: {
          select: {
            numero: true,
            promotion: {
              select: {
                nom: true,
              },
            },
          },
        },
      },
    });
  });
});
