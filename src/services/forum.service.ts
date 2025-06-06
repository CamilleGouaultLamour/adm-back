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

    async findAll() {
        return this.prisma.forum.findMany();
    }

    async createMany(param: { idPeriode: string; rows: { ue: string; pedagogicalResponsible: string }[] }) {
        const data = param.rows.map(row => ({
            idPeriode: param.idPeriode,
            resume: '',
            nomUE: row.ue,
            emailResponsable: row.pedagogicalResponsible
        }));
        return this.prisma.forum.createMany({
            data
        });
    }
}
