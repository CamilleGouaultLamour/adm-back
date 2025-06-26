/**
 * @swagger
 * tags:
 *   name: Promotions
 *   description: Gestion des promotions et de leur structure pédagogique
 */

/**
 * @swagger
 * /promotions:
 *   get:
 *     summary: Récupère toutes les promotions
 *     tags: [Promotions]
 *     responses:
 *       200:
 *         description: Liste des promotions avec semestres et périodes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/PromotionWithStructure'

 *   post:
 *     summary: Crée une nouvelle promotion avec ses semestres et périodes
 *     tags: [Promotions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreatePromotionRequest'
 *     responses:
 *       201:
 *         description: Promotion créée
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PromotionWithStructure'
 */

/**
 * @swagger
 * /promotions/{id}:
 *   delete:
 *     summary: Supprime une promotion (avec cascade)
 *     tags: [Promotions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la promotion à supprimer
 *     responses:
 *       204:
 *         description: Promotion supprimée
 *       404:
 *         description: Promotion non trouvée

 *   put:
 *     summary: Met à jour les périodes d’une promotion existante
 *     tags: [Promotions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la promotion à modifier
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdatePromotionRequest'
 *     responses:
 *       200:
 *         description: Promotion mise à jour
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PromotionWithStructure'
 *       404:
 *         description: Promotion non trouvée
 */
