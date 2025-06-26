/**
 * @swagger
 * tags:
 *   name: Forums
 *   description: Gestion des forums pédagogiques
 */

/**
 * @swagger
 * /forums:
 *   get:
 *     summary: Récupère tous les forums
 *     tags: [Forums]
 *     responses:
 *       200:
 *         description: Liste de tous les forums
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Forum'

 *   post:
 *     summary: Ajoute plusieurs forums pour une période donnée
 *     tags: [Forums]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AddManyForumsRequest'
 *     responses:
 *       201:
 *         description: Forums créés avec succès
 */

/**
 * @swagger
 * /forums/{id}:
 *   get:
 *     summary: Récupère un forum par son ID
 *     tags: [Forums]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Forum trouvé
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Forum'
 *       404:
 *         description: Forum non trouvé

 *   delete:
 *     summary: Supprime un forum par son ID
 *     tags: [Forums]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Supprimé avec succès
 *       404:
 *         description: Forum non trouvé
 */

/**
 * @swagger
 * /forums/periodes/{id}:
 *   get:
 *     summary: Récupère tous les forums liés à une période donnée
 *     tags: [Forums]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Liste des forums pour la période
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Forum'
 */

/**
 * @swagger
 * /forums/{id}/resume:
 *   get:
 *     summary: Récupère le résumé d’un forum
 *     tags: [Forums]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Résumé texte
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ForumResume'

 *   post:
 *     summary: Met à jour le résumé d’un forum
 *     tags: [Forums]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateForumResumeRequest'
 *     responses:
 *       200:
 *         description: Résumé mis à jour
 */
