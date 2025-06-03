import { PrismaClient } from '@prisma/client';

export class ForumService {

    private prisma: PrismaClient;

    constructor() {
        this.prisma = new PrismaClient();
    }

    async findAllByIdPeriode(idPeriode: string) {
        return this.prisma.forum.findMany({
            where: {
                idPeriode: idPeriode
            },
        });
    }

    async deleteById(idForum: string) {
        return this.prisma.forum.delete({
            where: {
                id: idForum
            },
        });
    }
}
