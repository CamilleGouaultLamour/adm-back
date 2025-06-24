import { PrismaClient } from '@prisma/client';
import { Vote } from '../data/vote';
import { PrismaService } from './prisma.service';

export class VoteService {
  private prisma: PrismaClient;
  private votesMap = new Map<string, Set<string>>(); // postId => Set de voterId

  constructor() {
    this.prisma = PrismaService.getInstance();
  }

  /**
   * Vérifie si l'utilisateur peut voter, sinon refuse.
   * Retourne l'objet de mise à jour des votes si succès, sinon null.
   */
  async checkVote({ postId, vote, previousVote }: Vote, voterId: string) {
    if (!this.votesMap.has(postId)) {
      this.votesMap.set(postId, new Set());
    }

    const voters = this.votesMap.get(postId)!;

    const hasAlreadyVoted = voters.has(voterId);

    // Cas : première fois que l'utilisateur vote
    if (!hasAlreadyVoted) {
      voters.add(voterId);
      return this.vote({ postId, vote, previousVote });
    }

    // Cas : l'utilisateur a déjà voté
    if (vote === 'cancel') {
      voters.delete(voterId);
      return this.vote({ postId, vote, previousVote });
    }

    if (vote !== previousVote) {
      // Changement de vote (ex: up -> down)
      return this.vote({ postId, vote, previousVote });
    }

    // Cas : utilisateur reclique sans changer
    console.log(
      `[VoteService] Utilisateur ${voterId} a déjà voté identique sur le post ${postId}`
    );
    return null;
  }

  /**
   * Met à jour les compteurs de votes dans la base
   */
  async vote({ postId, vote, previousVote }: Vote) {
    let upDelta = 0;
    let downDelta = 0;

    // Supprime le vote précédent
    if (previousVote === 'up') {
      upDelta -= 1;
    } else if (previousVote === 'down') {
      downDelta -= 1;
    }

    // Applique le nouveau vote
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
      console.error(
        '[VoteService] Erreur lors de la mise à jour du vote :',
        err
      );
      throw err;
    }
  }
}
