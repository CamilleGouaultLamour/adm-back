/**
 * @swagger
 * tags:
 *   name: Périodes
 *   description: Gestion des périodes pédagogiques
 */

/**
 * @swagger
 * /periodes/updateOpeningDate/{id}:
 *   patch:
 *     summary: Met à jour la date d'ouverture d'une période
 *     tags: [Périodes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la période à mettre à jour
 *     responses:
 *       200:
 *         description: Période mise à jour
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Periode'
 *       404:
 *         description: Période non trouvée
 */

/**
 * @swagger
 * /periodes/last:
 *   get:
 *     summary: Récupère les 5 dernières périodes ouvertes
 *     tags: [Périodes]
 *     responses:
 *       200:
 *         description: Liste des périodes récemment ouvertes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/PeriodeWithSemestre'
 */

/**
 * @swagger
 * /periodes/{id}:
 *   get:
 *     summary: Récupère une période par son ID
 *     tags: [Périodes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Période trouvée
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PeriodeWithSemestre'
 *       404:
 *         description: Période non trouvée
 */
