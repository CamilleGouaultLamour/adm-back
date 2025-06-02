import { Server as HTTPServer } from 'http';
import { Server as SocketIOServer, Socket } from 'socket.io';

let io: SocketIOServer;

export function initSocket(server: HTTPServer) {
    io = new SocketIOServer(server, {
        cors: {
            origin: '*',
        },
    });

    io.on('connect', (socket: Socket) => {
        console.log(`🟢 Client connecté : ${socket.id}`);

        // Handle disconnect
        socket.on('disconnect', () => {
            console.log(`🔴 Client déconnecté : ${socket.id}`);
        });

        // Handle custom events
    });
}

export function getIO(): SocketIOServer {
    if (!io) throw new Error("Socket.io not initialized!");
    return io;
}