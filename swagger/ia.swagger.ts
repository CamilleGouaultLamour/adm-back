/**
 * @swagger
 * tags:
 *   name: IA
 *   description: Routes pour la génération de contenu par IA
 */

/**
 * @swagger
 * /ia/generate-summary:
 *   post:
 *     summary: Génère un résumé automatique des messages d’un forum
 *     tags: [IA]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/GenerateSummaryRequest'
 *     responses:
 *       200:
 *         description: Résumé généré avec succès
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GenerateSummaryResponse'
 *       400:
 *         description: Données manquantes ou invalides
 *       500:
 *         description: Erreur interne (ex. clé API manquante, échec de génération)
 */
