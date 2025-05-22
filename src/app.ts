import express from 'express';
import morgan from 'morgan';
import cors from 'cors';

import emptyRoute from "./routes/empty.route";

const app = express();

// Middleware globaux
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Exemple de montage de routes
// app.use('/api/users', userRoutes);
app.use(emptyRoute) // TODO : retirer lors de l’ajout de vraies routes

// Middleware de gestion d’erreurs (à ajouter éventuellement)
// app.use(errorHandler);

export default app;
