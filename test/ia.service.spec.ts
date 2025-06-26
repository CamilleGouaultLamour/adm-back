import { IAService } from '../src/services/ia.service';
import { PostService } from '../src/services/post.service';
import axios from 'axios';

jest.mock('axios');
jest.mock('../src/services/post.service');

describe('IAService', () => {
  let iaService: IAService;

  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => {});
    jest.spyOn(console, 'error').mockImplementation(() => {});
    (PostService as jest.Mock).mockImplementation(() => ({
      getSelectedPostsByForumId: jest.fn(),
      getTopLikedPosts: jest.fn(),
    }));

    process.env.OPENROUTER_API_URL = 'https://fakeapi.com';
    process.env.OPENROUTER_API_KEY = 'fake-api-key';

    iaService = new IAService();
  });

  it('doit générer un résumé avec des posts sélectionnés', async () => {
    const fakePosts = [
      { contenu: 'Premier message' },
      { contenu: 'Deuxième message' },
    ];
    (
      iaService['postService'].getSelectedPostsByForumId as jest.Mock
    ).mockResolvedValue(fakePosts);

    (axios.post as jest.Mock).mockResolvedValue({
      data: {
        choices: [{ message: { content: 'Résumé généré' } }],
      },
    });

    const summary = await iaService.generateSummaryFromIA('forum1');

    expect(summary).toBe('Résumé généré');
    expect(axios.post).toHaveBeenCalledWith(
      process.env.OPENROUTER_API_URL,
      expect.any(Object),
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        }),
      })
    );
  });

  it('doit utiliser les posts les plus aimés si aucun post sélectionné', async () => {
    (
      iaService['postService'].getSelectedPostsByForumId as jest.Mock
    ).mockResolvedValue([]);
    (iaService['postService'].getTopLikedPosts as jest.Mock).mockResolvedValue([
      { contenu: 'Top post' },
    ]);
    (axios.post as jest.Mock).mockResolvedValue({
      data: {
        choices: [{ message: { content: 'Résumé avec top post' } }],
      },
    });

    const summary = await iaService.generateSummaryFromIA('forum1');
    expect(summary).toBe('Résumé avec top post');
  });

  it('doit lever une erreur si aucun post disponible', async () => {
    (
      iaService['postService'].getSelectedPostsByForumId as jest.Mock
    ).mockResolvedValue([]);
    (iaService['postService'].getTopLikedPosts as jest.Mock).mockResolvedValue(
      []
    );

    await expect(iaService.generateSummaryFromIA('forum1')).rejects.toThrow(
      'Aucun post disponible pour générer le résumé.'
    );
  });

  it('doit lever une erreur si clé API manquante', async () => {
    delete process.env.OPENROUTER_API_KEY;

    expect(() =>
      new IAService().generateSummaryFromIA('forum1')
    ).rejects.toThrow('Clé API manquante dans les variables d’environnement');
  });

  it('doit lever une erreur si URL API manquante', async () => {
    delete process.env.OPENROUTER_API_URL;

    expect(() =>
      new IAService().generateSummaryFromIA('forum1')
    ).rejects.toThrow(
      'URL de l’API manquante dans les variables d’environnement'
    );
  });
});
