// src/index.ts
import app from './app';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { initSocket } from './socket';

dotenv.config();

const PORT = process.env.PORT || 3001;
const server = createServer(app);
initSocket(server);

server.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});