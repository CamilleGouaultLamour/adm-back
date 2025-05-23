import { PrismaClient } from '@prisma/client';

export class PostService {

    private prisma: PrismaClient;

    constructor() {
        this.prisma = new PrismaClient();
    }

    // TODO: Lors de la création d'un Post, vérifie que la longueur maximale du contenu ne dépasse pas les 255 caractères

    async findAllByIdForum(idForum: string) {
        return this.prisma.post.findMany({
            where: {
                idForum: idForum
            },
        });
    }
}
