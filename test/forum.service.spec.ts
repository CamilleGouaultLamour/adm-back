import { ForumService } from '../src/services/forum.service';
import { PrismaService } from '../src/services/prisma.service';

jest.mock('../src/services/prisma.service');

describe('ForumService', () => {
  let forumService: ForumService;

  beforeEach(() => {
    (PrismaService.getInstance as jest.Mock).mockReturnValue({
      forum: {
        findMany: jest.fn(),
        delete: jest.fn(),
        createMany: jest.fn(),
        update: jest.fn(),
        findUnique: jest.fn(),
      },
    });

    forumService = new ForumService();
  });

  it('doit retourner tous les forums par idPeriode', async () => {
    const mockForums = [{ id: '1' }, { id: '2' }];
    (
      forumService['prisma'].forum.findMany as unknown as jest.Mock
    ).mockResolvedValue(mockForums);

    const result = await forumService.findAllByIdPeriode('5');

    expect(result).toEqual(mockForums);
    expect(forumService['prisma'].forum.findMany).toHaveBeenCalledWith({
      where: { idPeriode: '5' },
    });
  });

  it('doit supprimer un forum par id', async () => {
    (
      forumService['prisma'].forum.delete as unknown as jest.Mock
    ).mockResolvedValue({ id: '1' });

    const result = await forumService.deleteById('1');

    expect(result).toEqual({ id: '1' });
    expect(forumService['prisma'].forum.delete).toHaveBeenCalledWith({
      where: { id: '1' },
    });
  });

  it('doit retourner tous les forums', async () => {
    const mockForums = [{ id: '1' }];
    (
      forumService['prisma'].forum.findMany as unknown as jest.Mock
    ).mockResolvedValue(mockForums);

    const result = await forumService.findAll();

    expect(result).toEqual(mockForums);
  });

  it('doit créer plusieurs forums', async () => {
    (
      forumService['prisma'].forum.createMany as unknown as jest.Mock
    ).mockResolvedValue({ count: 2 });

    const input = {
      idPeriode: '5',
      rows: [
        { ue: 'Mathématiques', pedagogicalResponsible: 'Prof A' },
        { ue: 'Physique', pedagogicalResponsible: 'Prof B' },
      ],
    };

    const expectedData = [
      {
        nomUE: 'Mathématiques',
        emailResponsable: 'Prof A',
        idPeriode: '5',
        resume: '',
      },
      {
        nomUE: 'Physique',
        emailResponsable: 'Prof B',
        idPeriode: '5',
        resume: '',
      },
    ];

    const result = await forumService.createMany(input);

    expect(result).toEqual({ count: 2 });
    expect(forumService['prisma'].forum.createMany).toHaveBeenCalledWith({
      data: expectedData,
    });
  });

  it("doit mettre à jour le résumé d'un forum", async () => {
    const existingForum = { id: '1', titre: 'Existant' };
    const updatedForum = {
      id: '1',
      titre: 'Existant',
      resume: 'Résumé mis à jour',
    };

    (
      forumService['prisma'].forum.findUnique as unknown as jest.Mock
    ).mockResolvedValue(existingForum);
    (
      forumService['prisma'].forum.update as unknown as jest.Mock
    ).mockResolvedValue(updatedForum);

    const result = await forumService.updateResume('1', 'Résumé mis à jour');

    expect(result).toEqual(updatedForum);
    expect(forumService['prisma'].forum.findUnique).toHaveBeenCalledWith({
      where: { id: '1' },
    });
    expect(forumService['prisma'].forum.update).toHaveBeenCalledWith({
      where: { id: '1' },
      data: { resume: 'Résumé mis à jour' },
    });
  });

  it('doit retrouver un forum par id', async () => {
    const mockForum = { id: '1', titre: 'Forum de test' };
    (
      forumService['prisma'].forum.findUnique as unknown as jest.Mock
    ).mockResolvedValue(mockForum);

    const result = await forumService.findForumById('1');

    expect(result).toEqual(mockForum);
    expect(forumService['prisma'].forum.findUnique).toHaveBeenCalledWith({
      where: { id: '1' },
    });
  });
});
