import { PrismaClient } from '@prisma/client';

export class PromotionService {

    private prisma: PrismaClient;

    constructor() {
        this.prisma = new PrismaClient();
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
