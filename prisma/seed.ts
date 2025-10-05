// prisma/seed.ts

import { PrismaClient } from '@prisma/client';

const ueBySemestre: Record<number, string[]> = {
  1: [
    'Mathématiques de base: méthodes et outils',
    'Mathématiques discrètes',
    'Compréhension du travail et des entreprises',
    'Anglais (S1)',
    'Entreprise (S1)',
    'Conférences et témoignages (S1)',
    'Conception logicielle',
    'IHM',
    'Architectures distribuées',
    'Générique',
    'APSA (S1)',
  ],
  2: [
    'Anglais (S2)',
    'Entreprise (S2)',
    'Gestion des hommes et des entreprises',
    'Méthodes numériques',
    'Conférences et témoignages (S2)',
    'Qualité logicielle et méthodes agiles',
    'Graphes et algorithmiques',
    'Programmation avancée',
    'Projet agile',
    'APSA (S2)',
  ],
  3: [
    'Probabilités et Statistiques',
    'Applis mobiles',
    'Langages de programmation',
    'Méthodes formelles',
    'Mécanismes sociaux de la décision',
    'Dynamique des organisations',
    'APSA (S3)',
    'Anglais (S3)',
    'Entreprise (S3)',
    'Générique',
    'Conférences et témoignages (S3)',
  ],
  4: [
    'Modélisations des systèmes physiques',
    'Projet startups',
    'Gfx',
    'Web dev',
    'DevOps',
    "Systèmes d'exploitation",
    'Pilotage des organisations',
    'APSA (S4)',
    'Anglais (S4)',
    'Entreprise (S4)',
    'Conférences et témoignages (S4)',
  ],
  5: [
    'Ingénierie des langages',
    'Sensibilisation à la recherche',
    'Apprentissage automatique',
    'Projet front-back',
    'Clients légers',
    'RX',
    'Interactions collaboratives',
    'UXDevOps',
    'Infrastructure Cloud',
    'BigData',
    'IoT et énergie',
    'Enjeux économiques, juridiques et sociaux du numérique',
    'Ergonomie cognitive',
    'Stratégies numériques des organisations',
    'APSA (S5)',
    'Anglais (S5)',
    'Entreprise (S5)',
    'Conférences et témoignages (S5)',
  ],
  6: [],
};

const prenoms = ['Alice', 'Bob', 'Claire', 'David', 'Emma', 'François'];
const noms = ['Dupont', 'Martin', 'Lemoine', 'Durand', 'Bernard', 'Petit'];

const contenusPosts = [
  'Excellente UE, rien à dire.',
  'Trop dense pour moi.',
  'Pas convaincu par le contenu.',
  'Utile, mais j’aurais aimé plus d’exemples.',
  'J’ai kiffé le projet, c’était fun et formateur !',
  'Ça mériterait une meilleure organisation.',
  'On revoit ça en TD ? Je suis perdu.',
  'CM trop théorique, dommage.',

  'Le prof explique bien, mais je trouve que les supports de cours manquent d’exemples concrets. Ça rend la compréhension un peu plus difficile.',
  'L’UE d’IHM m’a vraiment ouvert les yeux sur la manière de penser une interface. On sous-estime trop souvent l’impact de l’ergonomie.',
  'Les TP en DevOps sont bien faits, mais trop courts. On a à peine le temps de finir qu’on passe déjà à un autre sujet.',
  'Je suis mitigé sur cette UE. Les thématiques sont intéressantes, mais on sent que tout n’est pas encore bien rodé dans l’organisation.',
  'Je recommande à tout le monde de lire les documents de Claire, elle a bien synthétisé les idées clés du chapitre 4 !',

  'J’ai trouvé l’UE sur la programmation avancée très formatrice. On sort clairement de notre zone de confort, mais on voit tout de suite l’application concrète dans nos projets. Même si le rythme est intense, ça vaut le coup.',
  'Je n’étais pas sûr de l’intérêt du cours sur les mécanismes sociaux au début, mais avec les exemples de cas concrets en entreprise, c’est devenu plus parlant. Ce serait encore mieux si on avait plus de temps pour débattre en classe.',
  'La gestion de projet agile était un vrai défi. Travailler en groupe n’est pas toujours simple, surtout quand les niveaux sont hétérogènes, mais ça reflète bien le travail en entreprise. Mention spéciale au prof pour sa disponibilité.',
  'Je pense que cette UE gagnerait à être scindée en deux. Il y a trop de notions différentes abordées en un seul bloc, et à la fin du semestre, on a du mal à savoir ce qu’on a vraiment retenu. La charge cognitive est trop élevée.',
  'Certains CM ne sont pas très interactifs, on passe plus de temps à recopier les slides qu’à réfléchir. Une inversion du modèle (flipped classroom ?) pourrait rendre les choses plus vivantes.',
  'Je suis bluffé par le cours de cloud computing. Les labs sont super bien pensés, et j’ai pu réutiliser certains scripts dans mes projets persos. C’est rare de pouvoir faire ce lien aussi directement.',
];

const prisma = new PrismaClient();

async function main(password: string) {
  const bcrypt = require('bcrypt');
  const prisma = new PrismaClient();

  await prisma.post.deleteMany();
  await prisma.forum.deleteMany();
  await prisma.periode.deleteMany();
  await prisma.semestre.deleteMany();
  await prisma.promotion.deleteMany();
  await prisma.utilisateur.deleteMany();

  const hash = await bcrypt.hash(password, 10);

  // Créer un utilisateur
  const utilisateur = await prisma.utilisateur.create({
    data: {
      password: hash,
    },
  });

  const promotions = await Promise.all([
    prisma.promotion.create({
      data: { nom: 'Promotion 2025', idUtilisateur: utilisateur.id },
    }),
    prisma.promotion.create({
      data: { nom: 'Promotion 2026', idUtilisateur: utilisateur.id },
    }),
    prisma.promotion.create({
      data: { nom: 'Promotion 2027', idUtilisateur: utilisateur.id },
    }),
  ]);

  function getRandomSubset<T>(array: T[], min: number, max: number): T[] {
    const count = Math.floor(Math.random() * (max - min + 1)) + min;
    const shuffled = [...array].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }

  function getRandomElement(arr: string[]): string {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function generateEmail(): string {
    const prenom = getRandomElement(prenoms);
    const nom = getRandomElement(noms);
    return `${prenom.toLowerCase()}.${nom.toLowerCase()}@imt.fr`;
  }

  for (const promotion of promotions) {
    for (let semestreNum = 1; semestreNum <= 6; semestreNum++) {
      const semestre = await prisma.semestre.create({
        data: {
          numero: semestreNum,
          idPromotion: promotion.id,
        },
      });

      for (let periodeNum = 1; periodeNum <= 2; periodeNum++) {
        const periode = await prisma.periode.create({
          data: {
            numero: periodeNum,
            idSemestre: semestre.id,
            lastOpening: null,
          },
        });

        const ues = ueBySemestre[semestreNum] || [];
        const selectedUEs = getRandomSubset(ues, 4, 6);

        for (const nomUE of selectedUEs) {
          const forum = await prisma.forum.create({
            data: {
              resume: 'Résumé du forum',
              nomUE,
              emailResponsable: generateEmail(),
              idPeriode: periode.id,
            },
          });
          const nbPosts = Math.floor(Math.random() * 11) + 20;
          for (let i = 0; i < nbPosts; i++) {
            const contenu =
              contenusPosts[Math.floor(Math.random() * contenusPosts.length)];
            await prisma.post.create({
              data: {
                contenu,
                dateCreation: new Date(),
                nbUpvotes: Math.floor(Math.random() * 15),
                nbDownvotes: Math.floor(Math.random() * 5),
                idForum: forum.id,
              },
            });
          }
        }
      }
    }
  }

  console.log('✅ Données de test insérées avec succès !');
}

main(process.argv[2])
  .catch((e) => {
    console.error('❌ Erreur lors du seed :', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
