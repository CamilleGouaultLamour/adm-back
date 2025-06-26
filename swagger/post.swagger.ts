/**
 * @swagger
 * tags:
 *   name: Posts
 *   description: Gestion des messages postés dans les forums
 */

/**
 * @swagger
 * /posts/forums/{id}:
 *   get:
 *     summary: Récupère tous les posts d’un forum
 *     tags: [Posts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID du forum
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Liste des posts du forum
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Post'
 */

/**
 * @swagger
 * /posts:
 *   post:
 *     summary: Crée un nouveau post dans un forum
 *     tags: [Posts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreatePostRequest'
 *     responses:
 *       201:
 *         description: Post créé avec succès
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Post'
 *       400:
 *         description: Données invalides
 */

/**
 * @swagger
 * /posts/forums/top/{idForum}:
 *   get:
 *     summary: Récupère les posts les plus aimés d’un forum
 *     tags: [Posts]
 *     parameters:
 *       - in: path
 *         name: idForum
 *         required: true
 *         description: ID du forum
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Liste des posts les plus upvotés
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Post'
 */
