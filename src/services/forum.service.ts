import { PrismaClient } from '@prisma/client';
import { PrismaService } from './prisma.service';

export class ForumService {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = PrismaService.getInstance();
  }

  async findAllByIdPeriode(idPeriode: string) {
    return this.prisma.forum.findMany({
      where: {
        idPeriode: idPeriode,
      },
    });
  }

  async deleteById(idForum: string) {
    return this.prisma.forum.delete({
      where: {
        id: idForum,
      },
    });
  }

  async findAll() {
    return this.prisma.forum.findMany();
  }

  async createMany(param: {
    idPeriode: string;
    rows: { ue: string; pedagogicalResponsible: string }[];
  }) {
    const data = param.rows.map((row) => ({
      idPeriode: param.idPeriode,
      resume: '',
      nomUE: row.ue,
      emailResponsable: row.pedagogicalResponsible,
    }));
    return this.prisma.forum.createMany({
      data,
    });
  }

  async getResumeById(idForum: string): Promise<string | null> {
    const forum = await this.prisma.forum.findUnique({
      where: { id: idForum },
      select: { resume: true },
    });

    return forum?.resume ?? '';
  }

  async updateResume(idForum: string, resume: string) {
    const existingForum = await this.prisma.forum.findUnique({
      where: { id: idForum },
    });

    if (!existingForum) {
      throw new Error('Forum not found');
    }

    return this.prisma.forum.update({
      where: { id: idForum },
      data: { resume },
    });
  }

  async findForumById(idForum: string) {
    return this.prisma.forum.findUnique({
      where: { id: idForum },
    });
  }
}
