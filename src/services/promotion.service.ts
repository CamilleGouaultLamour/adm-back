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

  async addManyWithSemestresAndPeriodes(data: {
    idUtilisateur: string;
    promotionName: string;
    semesters: number[];
  }) {
    const promotion = await this.prisma.promotion.create({
      data: {
        nom: data.promotionName,
        idUtilisateur: data.idUtilisateur,
        semestres: {
          create: data.semesters.map((semestre, index) => ({
            numero: index + 1,
            periodes: {
              create: Array.from({ length: semestre }, (_, i) => ({
                numero: i + 1,
                lastOpening: null,
              })),
            },
          })),
        },
      },
    });

    if (!promotion) {
      throw new Error(
        'Une erreur est survenue lors de la création de la promotion'
      );
    }

    return promotion;
  }

  async deleteOneById(id: string) {
    // 1. Supprimer tous les posts via les forums des périodes des semestres de la promotion
    await this.prisma.post.deleteMany({
      where: {
        forum: {
          periode: {
            semestre: {
              idPromotion: id,
            },
          },
        },
      },
    });

    // 2. Supprimer tous les forums
    await this.prisma.forum.deleteMany({
      where: {
        periode: {
          semestre: {
            idPromotion: id,
          },
        },
      },
    });

    // 3. Supprimer toutes les périodes
    await this.prisma.periode.deleteMany({
      where: {
        semestre: {
          idPromotion: id,
        },
      },
    });

    // 4. Supprimer tous les semestres
    await this.prisma.semestre.deleteMany({
      where: {
        idPromotion: id,
      },
    });

    // 5. Supprimer la promotion
    const promotion = await this.prisma.promotion.delete({
      where: { id },
    });

    if (!promotion) {
      throw new Error('Promotion not found');
    }

    return promotion;
  }

  async updateOneById(id: string, data: number[]) {
    // Update the semesters of the promotion
    const previousPromotion = await this.prisma.promotion.findUnique({
      where: { id },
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

    for (let i = 0; i < (previousPromotion?.semestres?.length ?? 0); i++) {
      const semestre = previousPromotion?.semestres[i];
      if (semestre && data[i] !== undefined) {
        if (semestre.periodes.length > data[i]) {
          await this.decreasePeriodCount(semestre.id, data[i]);
        } else if (semestre.periodes.length < data[i]) {
          await this.increasePeriodCount(semestre, data[i]);
        }
      }
    }

    return this.prisma.promotion.findUnique({
      where: { id },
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

  private async decreasePeriodCount(idSemestre: string, newCount: number) {
    const periodesToDelete = await this.prisma.periode.findMany({
      where: {
        idSemestre: idSemestre,
        numero: {
          gt: newCount,
        },
      },
      select: { id: true },
    });

    const periodeIds = periodesToDelete.map((p) => p.id);

    await this.prisma.post.deleteMany({
      where: {
        forum: {
          idPeriode: { in: periodeIds },
        },
      },
    });

    await this.prisma.forum.deleteMany({
      where: {
        idPeriode: { in: periodeIds },
      },
    });

    await this.prisma.periode.deleteMany({
      where: {
        id: { in: periodeIds },
      },
    });
  }

  private async increasePeriodCount(semestre: any, periodCount: number) {
    await this.prisma.semestre.update({
      where: { id: semestre.id },
      data: {
        periodes: {
          create: Array.from(
            { length: periodCount - semestre.periodes.length },
            (_, j) => ({
              numero: semestre.periodes.length + j + 1,
              lastOpening: null,
            })
          ),
        },
      },
    });
  }
}
