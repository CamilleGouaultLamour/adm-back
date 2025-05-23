import express from 'express';
import morgan from 'morgan';
import cors from 'cors';

import forumRoute from "./routes/forum.route";
import promotionRoute from './routes/promotion.route';
import postRoute from './routes/post.route';

const app = express();

// Middleware globaux
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Exemple de montage de routes
// app.use('/api/users', userRoutes);
app.use(forumRoute)
app.use(promotionRoute)
app.use(postRoute)

// Middleware de gestion d’erreurs (à ajouter éventuellement)
// app.use(errorHandler);

export default app;
