import { PrismaClient } from '@prisma/client';
import { PrismaService } from './prisma.service';

export class PostService {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = PrismaService.getInstance();
  }

  async findAllByIdForum(idForum: string) {
    return this.prisma.post.findMany({
      where: {
        idForum: idForum,
      },
    });
  }

  async createPost(contenu: string, idForum: string) {
    return await this.prisma.post.create({
      data: {
        contenu,
        idForum,
        dateCreation: new Date(),
        nbUpvotes: 0,
        nbDownvotes: 0,
      },
    });
  }

  async deleteById(idPost: string) {
    return this.prisma.post.delete({
      where: {
        id: idPost,
      },
    });
  }

  async deleteAllByIdForum(idForum: string) {
    return await this.prisma.post.deleteMany({
      where: {
        idForum: idForum,
      },
    });
  }

  async getTopLikedPosts(idForum: string, limit = 5) {
    return this.prisma.post.findMany({
      where: { idForum },
      orderBy: { nbUpvotes: 'desc' },
      take: limit,
    });
  }
  async togglePostSelection(postId: string) {
    const post = await this.prisma.post.findUnique({
      where: { id: postId },
    });

    if (!post) {
      throw new Error('Post not found');
    }

    const updated = await this.prisma.post.update({
      where: { id: postId },
      data: { isSelected: !post.isSelected },
    });

    return updated;
  }

  async getSelectedPostsByForumId(idForum: string) {
  return this.prisma.post.findMany({
    where: {
      idForum,
      isSelected: true,
    },
  });
}
}
