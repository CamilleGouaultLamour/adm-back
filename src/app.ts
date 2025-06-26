import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import morgan from 'morgan';

import { swaggerSpec, swaggerUi } from './swagger';

import authRoute from './routes/auth.route';
import forumRoute from './routes/forum.route';
import postRoute from './routes/post.route';
import promotionRoute from './routes/promotion.route';
import periodeRoute from './routes/periode.route';
import iaRoutes from './routes/ia.route';

const app = express();

// Middleware globaux
app.use(
  cors({
    origin: 'http://localhost:3000',
    credentials: true,
  })
);
app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/auth', authRoute);
app.use(forumRoute);
app.use(postRoute);
app.use(promotionRoute);
app.use(periodeRoute);
app.use(iaRoutes);

// Middleware de gestion d’erreurs (à ajouter éventuellement)
// app.use(errorHandler);

export default app;
