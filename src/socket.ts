import { Server as HTTPServer } from 'http';
import { Server as SocketIOServer, Socket } from 'socket.io';

let io: SocketIOServer;
let isFrozen = false;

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
        socket.on('getBlockState', () => {
            console.log(`🔄 Client demande l'état du blocage : ${socket.id}`);
            console.log(`Blocage actuel : ${isFrozen}`);
            socket.emit('getBlockState_', { blocked: isFrozen });
        });

        socket.on('toggleBlock', (params: { sourcePage: string, idSender: string }) => {
            isFrozen = !isFrozen;
            io.emit('toggleBlock_', {...params, blocked: isFrozen });
        });
    });
}

export function getIO(): SocketIOServer {
    if (!io) throw new Error("Socket.io not initialized!");
    return io;
}