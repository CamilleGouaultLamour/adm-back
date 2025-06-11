import { PrismaClient } from '@prisma/client';
import { Vote } from '../data/vote';
import { PrismaService } from './prisma.service';

export class VoteService {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = PrismaService.getInstance();
  }

  async vote({ postId, vote, previousVote }: Vote) {
    let upDelta = 0;
    let downDelta = 0;

    // Remove previous vote
    if (previousVote === 'up') {
      upDelta -= 1;
    } else if (previousVote === 'down') {
      downDelta -= 1;
    }

    // Apply new vote
    if (vote === 'up') {
      upDelta += 1;
    } else if (vote === 'down') {
      downDelta += 1;
    }

    try {
      const updatedPost = await this.prisma.post.update({
        where: { id: postId },
        data: {
          nbUpvotes: { increment: upDelta },
          nbDownvotes: { increment: downDelta },
        },
        select: {
          nbUpvotes: true,
          nbDownvotes: true,
        },
      });

      return {
        postId,
        nbUpVotes: updatedPost.nbUpvotes,
        nbDownVotes: updatedPost.nbDownvotes,
      };
    } catch (err) {
      console.error('Erreur lors de la mise à jour du vote :', err);
      throw err;
    }
  }
}