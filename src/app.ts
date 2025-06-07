import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import morgan from 'morgan';

import authRoute from "./routes/auth.route";
import forumRoute from "./routes/forum.route";
import postRoute from './routes/post.route';
import promotionRoute from './routes/promotion.route';
import periodeRoute from './routes/periode.route';

const app = express();

// Middleware globaux
app.use(cors({
  origin: 'http://localhost:3000',  // adresse précise de ton front
  credentials: true,                 // autorise les cookies cross-origin
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser());

// Exemple de montage de routes
app.use('/auth', authRoute)
app.use(forumRoute)
app.use(postRoute)
app.use(promotionRoute)
app.use(periodeRoute)

// Middleware de gestion d’erreurs (à ajouter éventuellement)
// app.use(errorHandler);

export default app;
