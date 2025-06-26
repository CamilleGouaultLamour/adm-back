import { VoteService } from '../src/services/vote.service';
import { PrismaService } from '../src/services/prisma.service';

jest.mock('../src/services/prisma.service');

describe('VoteService', () => {
  let voteService: VoteService;

  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => {});
    jest.spyOn(console, 'error').mockImplementation(() => {});
    (PrismaService.getInstance as jest.Mock).mockReturnValue({
      post: {
        update: jest.fn(),
      },
    });

    voteService = new VoteService();
  });

  it('doit permettre à un utilisateur de voter la première fois', async () => {
    const mockPost = { nbUpvotes: 1, nbDownvotes: 0 };
    (
      voteService['prisma'].post.update as unknown as jest.Mock
    ).mockResolvedValue(mockPost);

    const result = await voteService.checkVote(
      { postId: 'post1', vote: 'up', previousVote: null },
      'user1'
    );

    expect(result).toEqual({
      postId: 'post1',
      nbUpVotes: 1,
      nbDownVotes: 0,
    });
    expect(voteService['prisma'].post.update).toHaveBeenCalled();
  });

  it("doit annuler le vote si l'utilisateur reclique sur cancel", async () => {
    const mockPost = { nbUpvotes: 0, nbDownvotes: 0 };
    (
      voteService['prisma'].post.update as unknown as jest.Mock
    ).mockResolvedValue(mockPost);

    // Simuler que l'utilisateur a déjà voté
    await voteService.checkVote(
      { postId: 'post1', vote: 'up', previousVote: null },
      'user1'
    );

    const result = await voteService.checkVote(
      { postId: 'post1', vote: 'cancel', previousVote: 'up' },
      'user1'
    );

    expect(result).toEqual({
      postId: 'post1',
      nbUpVotes: 0,
      nbDownVotes: 0,
    });
  });

  it('doit autoriser un changement de vote', async () => {
    const mockPost = { nbUpvotes: 0, nbDownvotes: 1 };
    (
      voteService['prisma'].post.update as unknown as jest.Mock
    ).mockResolvedValue(mockPost);

    await voteService.checkVote(
      { postId: 'post1', vote: 'up', previousVote: null },
      'user1'
    );

    const result = await voteService.checkVote(
      { postId: 'post1', vote: 'down', previousVote: 'up' },
      'user1'
    );

    expect(result).toEqual({
      postId: 'post1',
      nbUpVotes: 0,
      nbDownVotes: 1,
    });
  });

  it('doit refuser un vote identique', async () => {
    (
      voteService['prisma'].post.update as unknown as jest.Mock
    ).mockResolvedValue({
      nbUpvotes: 1,
      nbDownvotes: 0,
    });

    await voteService.checkVote(
      { postId: 'post1', vote: 'up', previousVote: null },
      'user1'
    );

    const result = await voteService.checkVote(
      { postId: 'post1', vote: 'up', previousVote: 'up' },
      'user1'
    );

    expect(result).toBeNull();
  });

  it('doit gérer les erreurs lors de la mise à jour du vote', async () => {
    (
      voteService['prisma'].post.update as unknown as jest.Mock
    ).mockRejectedValue(new Error('Échec de la mise à jour'));

    await expect(
      voteService.vote({ postId: 'post1', vote: 'up', previousVote: null })
    ).rejects.toThrow('Échec de la mise à jour');
  });
});
