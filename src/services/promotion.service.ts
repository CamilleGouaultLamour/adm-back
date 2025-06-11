import { PrismaClient } from '@prisma/client';
import { PrismaService } from './prisma.service';

export class PromotionService {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = PrismaService.getInstance();
  }

  async findMany() {
    return this.prisma.promotion.findMany({
      orderBy: {
        nom: 'asc',
      },
      include: {
        semestres: {
          orderBy: {
            numero: 'asc',
          },
          include: {
            periodes: {
              orderBy: {
                numero: 'asc',
              },
            },
          },
        },
      },
    });
  }
}
