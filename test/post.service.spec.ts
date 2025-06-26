import { PostService } from '../src/services/post.service';
import { PrismaService } from '../src/services/prisma.service';

jest.mock('../src/services/prisma.service');

describe('PostService', () => {
  let postService: PostService;

  beforeEach(() => {
    (PrismaService.getInstance as jest.Mock).mockReturnValue({
      post: {
        findMany: jest.fn(),
        create: jest.fn(),
        delete: jest.fn(),
        deleteMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
      },
    });

    postService = new PostService();
  });

  it('doit retourner tous les posts par idForum', async () => {
    const posts = [{ id: '1' }, { id: '2' }];
    (
      postService['prisma'].post.findMany as unknown as jest.Mock
    ).mockResolvedValue(posts);

    const result = await postService.findAllByIdForum('5');

    expect(result).toEqual(posts);
    expect(postService['prisma'].post.findMany).toHaveBeenCalledWith({
      where: { idForum: '5' },
    });
  });

  it('doit créer un post', async () => {
    const date = new Date();

    (
      postService['prisma'].post.create as unknown as jest.Mock
    ).mockResolvedValue({
      id: '1',
      contenu: 'Hello',
      dateCreation: date,
      idForum: '1',
      idUtilisateur: '10',
      nbUpvotes: 0,
      nbDownvotes: 0,
    });

    const result = await postService.createPost('Hello', '1');

    expect(postService['prisma'].post.create).toHaveBeenCalledWith({
      data: {
        contenu: 'Hello',
        dateCreation: date,
        idForum: '1',
        nbDownvotes: 0,
        nbUpvotes: 0,
      },
    });
  });

  it('doit supprimer un post par id', async () => {
    (
      postService['prisma'].post.delete as unknown as jest.Mock
    ).mockResolvedValue({ id: '1' });

    const result = await postService.deleteById('1');

    expect(result).toEqual({ id: '1' });
    expect(postService['prisma'].post.delete).toHaveBeenCalledWith({
      where: { id: '1' },
    });
  });

  it('doit supprimer tous les posts par idForum', async () => {
    (
      postService['prisma'].post.deleteMany as unknown as jest.Mock
    ).mockResolvedValue({ count: 3 });

    const result = await postService.deleteAllByIdForum('5');

    expect(result).toEqual({ count: 3 });
    expect(postService['prisma'].post.deleteMany).toHaveBeenCalledWith({
      where: { idForum: '5' },
    });
  });

  it('doit retourner les posts les plus likés', async () => {
    const posts = [
      {
        id: '1',
        nbUpvotes: 15,
        contenu: 'Post 1',
        dateCreation: new Date(),
        nbDownvotes: 0,
      },
      {
        id: '2',
        nbUpvotes: 10,
        contenu: 'Post 2',
        dateCreation: new Date(),
        nbDownvotes: 0,
      },
    ];

    (
      postService['prisma'].post.findMany as unknown as jest.Mock
    ).mockResolvedValue(posts);

    const result = await postService.getTopLikedPosts('5');

    expect(result).toEqual(posts);
    expect(postService['prisma'].post.findMany).toHaveBeenCalledWith({
      where: { idForum: '5' },
      orderBy: { nbUpvotes: 'desc' },
      take: 5,
    });
  });

  it("doit inverser la sélection d'un post", async () => {
    const existingPost = { id: '1', isSelected: false };
    const updatedPost = { id: '1', isSelected: true };

    (
      postService['prisma'].post.findUnique as unknown as jest.Mock
    ).mockResolvedValue(existingPost);
    (
      postService['prisma'].post.update as unknown as jest.Mock
    ).mockResolvedValue(updatedPost);

    const result = await postService.togglePostSelection('1');

    expect(result).toEqual(updatedPost);
    expect(postService['prisma'].post.findUnique).toHaveBeenCalledWith({
      where: { id: '1' },
    });
    expect(postService['prisma'].post.update).toHaveBeenCalledWith({
      where: { id: '1' },
      data: { isSelected: true },
    });
  });
});
