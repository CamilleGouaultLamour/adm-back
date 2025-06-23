import { PrismaClient } from '@prisma/client';
import { PrismaService } from './prisma.service';

export class PeriodeService {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = PrismaService.getInstance();
  }

  async updatePeriode(id: string) {
    return await this.prisma.periode.update({
      where: { id },
      data: {
        lastOpening: new Date(),
      },
    });
  }

  async getRecentModifiedPeriodes() {
    return await this.prisma.periode.findMany({
      where: {
        lastOpening: {
          not: null,
        },
      },
      orderBy: {
        lastOpening: 'desc',
      },
      take: 5,
      select: {
        id: true,
        numero: true,
        lastOpening: true,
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
  }

  async getPeriodeById(idPeriode: string) {
    return await this.prisma.periode.findUnique({
      where: { id : idPeriode },
      select: {
        id: true,
        numero: true,
        lastOpening: true,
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
  }
}
