// prisma/seed.ts

import { PrismaClient } from '@prisma/client';
import { addDays } from 'date-fns';

const ueBySemestre: Record<number, string[]> = {
  1: [
    "FIL-A1-UE01-N - Mathématiques de base: méthodes et outils",
    "FIL-A1-UE02-N - Mathématiques discrètes",
    "FIL-A1-UE03-N - Compréhension du travail et des entreprises",
    "FIL-A1-UE04-N - Anglais (S1)",
    "FIL-A1-UE05-N - Entreprise (S1)",
    "FIL-A1-UE06-N - Conférences et témoignages (S1)",
    "FIL-A1-UE07-N - Conception logicielle",
    "FIL-A1-UE08-N - IHM",
    "FIL-A1-UE09-N - Architectures distribuées",
    "FIL-A1-UE0-N - Générique",
    "FIL-A1-UE10-N - APSA (S1)",
  ],
  2: [
    "FIL-A1-UE11-N - Anglais (S2)",
    "FIL-A1-UE12-N - Entreprise (S2)",
    "FIL-A1-UE13-N - Gestion des hommes et des entreprises",
    "FIL-A1-UE14-N - Méthodes numériques",
    "FIL-A1-UE15-N - Conférences et témoignages (S2)",
    "FIL-A1-UE16-N - Qualité logicielle et méthodes agiles",
    "FIL-A1-UE17-N - Graphes et algorithmiques",
    "FIL-A1-UE18-N - Programmation avancée",
    "FIL-A1-UE19-N - Projet agile",
    "FIL-A1-UE20-N - APSA (S2)",
  ],
  3: [
    "FIL-A2-UE01-N - Probabilités et Statistiques",
    "FIL-A2-UE02-N - Applis mobiles",
    "FIL-A2-UE03-N - Langages de programmation",
    "FIL-A2-UE04-N - Méthodes formelles",
    "FIL-A2-UE05-N - Mécanismes sociaux de la décision",
    "FIL-A2-UE06-N - Dynamique des organisations",
    "FIL-A2-UE07-N - APSA (S3)",
    "FIL-A2-UE08-N - Anglais (S3)",
    "FIL-A2-UE09-N - Entreprise (S3)",
    "FIL-A2-UE0-N - Générique",
    "FIL-A2-UE10-N - Conférences et témoignages (S3)",
  ],
  4: [
    "FIL-A2-UE11-N - Modélisations des systèmes physiques",
    "FIL-A2-UE12-N - Projet startups",
    "FIL-A2-UE13-N - Gfx",
    "FIL-A2-UE14-N - Web dev",
    "FIL-A2-UE15-N - DevOps",
    "FIL-A2-UE16-N - Systèmes d'exploitation",
    "FIL-A2-UE17-N - Pilotage des organisations",
    "FIL-A2-UE18-N - APSA (S4)",
    "FIL-A2-UE19-N - Anglais (S4)",
    "FIL-A2-UE20-N - Entreprise (S4)",
    "FIL-A2-UE21-N - Conférences et témoignages (S4)",
  ],
  5: [
    "FIL-A3-UE01-N - Ingénierie des langages",
    "FIL-A3-UE02-N - Sensibilisation à la recherche",
    "FIL-A3-UE03-N - Apprentissage automatique",
    "FIL-A3-UE04-N - Projet front-back",
    "FIL-A3-UE05-N - Clients légers",
    "FIL-A3-UE06-N - RX",
    "FIL-A3-UE07-N - Interactions collaboratives",
    "FIL-A3-UE08-N - UXDevOps",
    "FIL-A3-UE09-N - Infrastructure Cloud",
    "FIL-A3-UE10-N - BigData",
    "FIL-A3-UE11-N - IoT et énergie",
    "FIL-A3-UE12-N - Enjeux économiques, juridiques et sociaux du numérique",
    "FIL-A3-UE13-N - Ergonomie cognitive",
    "FIL-A3-UE14-N - Stratégies numériques des organisations",
    "FIL-A3-UE15-N - APSA (S5)",
    "FIL-A3-UE16-N - Anglais (S5)",
    "FIL-A3-UE17-N - Entreprise (S5)",
    "FIL-A3-UE18-N - Conférences et témoignages (S5)",
  ],
  6: [],
};

const prenoms = ["Alice", "Bob", "Claire", "David", "Emma", "François"];
const noms = ["Dupont", "Martin", "Lemoine", "Durand", "Bernard", "Petit"];



const prisma = new PrismaClient();

async function main() {
  // Créer un utilisateur
  const utilisateur = await prisma.utilisateur.create({
    data: {
      password: '123456',
    },
  });


  const promotions = await Promise.all([
    prisma.promotion.create({ data: { nom: 'Promotion 2025', idUtilisateur: utilisateur.id } }),
    prisma.promotion.create({ data: { nom: 'Promotion 2026', idUtilisateur: utilisateur.id } }),
    prisma.promotion.create({ data: { nom: 'Promotion 2027', idUtilisateur: utilisateur.id } }),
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
        const dateDebut = new Date(2025, (semestreNum - 1) * 2 + (periodeNum - 1), 1);
        const dateFin = new Date(2025, (semestreNum - 1) * 2 + periodeNum, 0);

        const periode = await prisma.periode.create({
          data: {
            numero: periodeNum,
            dateDebut,
            dateFin,
            idSemestre: semestre.id,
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
          await prisma.post.create({
            data: {
              contenu: `Bienvenue dans le forum de l'UE "${nomUE}" (Période ${periode.numero})`,
              dateCreation: new Date(),
              nbUpvotes: Math.floor(Math.random() * 10),
              nbDownvotes: Math.floor(Math.random() * 3),
              idForum: forum.id,
            },
          });
        }
      }
    }
  }


  console.log('✅ Données de test insérées avec succès !');
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seed :', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });