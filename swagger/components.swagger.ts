/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT

 *   schemas:
 *     LoginRequest:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *         password:
 *           type: string
 *           format: password

 *     LoginResponse:
 *       type: object
 *       properties:
 *         accessToken:
 *           type: string

 *     UserStatus:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         role:
 *           type: string

 *     Forum:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         idPeriode:
 *           type: string
 *         nomUE:
 *           type: string
 *         resume:
 *           type: string
 *         emailResponsable:
 *           type: string

 *     AddManyForumsRequest:
 *       type: object
 *       required:
 *         - idPeriode
 *         - rows
 *       properties:
 *         idPeriode:
 *           type: string
 *         rows:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               ue:
 *                 type: string
 *               pedagogicalResponsible:
 *                 type: string

 *     ForumResume:
 *       type: object
 *       properties:
 *         resume:
 *           type: string

 *     UpdateForumResumeRequest:
 *       type: object
 *       required:
 *         - resume
 *       properties:
 *         resume:
 *           type: string

 *     GenerateSummaryRequest:
 *       type: object
 *       required:
 *         - idForum
 *       properties:
 *         idForum:
 *           type: string
 *           description: ID du forum à résumer

 *     GenerateSummaryResponse:
 *       type: object
 *       properties:
 *         summary:
 *           type: string
 *           description: Résumé généré par l’IA

 *     Periode:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         numero:
 *           type: integer
 *         lastOpening:
 *           type: string
 *           format: date-time

 *     PeriodeWithSemestre:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         numero:
 *           type: integer
 *         lastOpening:
 *           type: string
 *           format: date-time
 *         semestre:
 *           type: object
 *           properties:
 *             numero:
 *               type: integer
 *             promotion:
 *               type: object
 *               properties:
 *                 nom:
 *                   type: string

 *     Post:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         contenu:
 *           type: string
 *         idForum:
 *           type: string
 *         dateCreation:
 *           type: string
 *           format: date-time
 *         nbUpvotes:
 *           type: integer
 *         nbDownvotes:
 *           type: integer
 *         isSelected:
 *           type: boolean

 *     CreatePostRequest:
 *       type: object
 *       required:
 *         - contenu
 *         - idForum
 *       properties:
 *         contenu:
 *           type: string
 *           description: Contenu du message
 *         idForum:
 *           type: string
 *           description: ID du forum dans lequel publier

 *     CreatePromotionRequest:
 *       type: object
 *       required:
 *         - idUtilisateur
 *         - promotionName
 *         - semesters
 *       properties:
 *         idUtilisateur:
 *           type: string
 *         promotionName:
 *           type: string
 *         semesters:
 *           type: array
 *           description: "Nombre de périodes pour chaque semestre (ex: [2,3])"
 *           items:
 *             type: integer

 *     UpdatePromotionRequest:
 *       type: array
 *       description: "Nombre de périodes pour chaque semestre (ex: [2, 4, 1])"
 *       items:
 *         type: integer

 *     PromotionWithStructure:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         nom:
 *           type: string
 *         semestres:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               id:
 *                 type: string
 *               numero:
 *                 type: integer
 *               periodes:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     numero:
 *                       type: integer
 *                     lastOpening:
 *                       type: string
 *                       format: date-time
 */
