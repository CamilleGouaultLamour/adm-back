import axios from 'axios';
import { PostService } from './post.service';

export class IAService {
  private readonly apiUrl = process.env.OPENROUTER_API_URL;
  private readonly apiKey = process.env.OPENROUTER_API_KEY;
  private readonly postService = new PostService();

  async generateSummaryFromIA(idForum: string): Promise<string> {
    if (!this.apiKey) {
      throw new Error('Clé API manquante dans les variables d’environnement');
    }

    if (!this.apiUrl) {
      throw new Error(
        'URL de l’API manquante dans les variables d’environnement'
      );
    }

    let posts = await this.postService.getSelectedPostsByForumId(idForum);
    console.log(`Nombre de posts sélectionnés : ${posts.length}`);
    if (!posts || posts.length === 0) {
      console.log(
        'Aucun post sélectionné, récupération des posts les plus aimés...'
      );
      posts = await this.postService.getTopLikedPosts(idForum);
    }

    if (!posts || posts.length === 0) {
      throw new Error('Aucun post disponible pour générer le résumé.');
    }

    const systemPrompt = `Tu es un enseignant rédigeant une synthèse des retours d'étudiants sur une Unité d'Enseignement (UE), à partir de leurs messages les plus aimés.

En te basant uniquement sur ces messages, rédige un court paragraphe synthétique destiné aux enseignants responsables de l’UE.

Le résumé doit :
– Être neutre, poli, et professionnel.
– Utiliser un ton impersonnel adapté à un échange entre collègues.
– Faire ressortir clairement les points positifs et les critiques (même implicites).
– Comporter uniquement le contenu du résumé, sans introduction ni conclusion.
– Être rédigé sous forme de quelques phrases, en un seul paragraphe.

Exemples de formulation attendue :
– "Les étudiants ont particulièrement apprécié..."
– "Des remarques ont été formulées concernant..."
– "Il a été suggéré de..."

Ne mentionne pas que ce sont des messages ni que ce résumé est généré automatiquement. Rédige le texte comme s’il était écrit par un professeur.

Utilise un niveau de français soutenu, fluide et clair, sans expressions familières.`;

    const joinedMessages = posts.map((msg) => `• ${msg.contenu}`).join('\n\n');
    const prompt = `${systemPrompt}\n\nMessages à résumer :\n\n• ${joinedMessages}`;
    const response = await axios.post(
      this.apiUrl,
      {
        model: 'x-ai/grok-4-fast:free',
        messages: [{ role: 'user', content: prompt }],
      },
      {
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data.choices[0].message.content;
  }
}
