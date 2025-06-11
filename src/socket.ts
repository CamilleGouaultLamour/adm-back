import { Server as HTTPServer } from 'http';
import { Server as SocketIOServer, Socket } from 'socket.io';
import { Post } from './data/post';
import { VoteService } from './services/vote.service';
import { Vote } from './data/vote';

let io: SocketIOServer;
let isFrozen = false;
const voteService = new VoteService();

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
    socket.on('new_post', (params: { newPost: Post; idSender: string, forumId: string }) => {
      console.log(
        `🟢 Nouveau post reçu de ${params.idSender} (socket: ${socket.id})`
      );
      io.emit('new_post_', {
        newPost: params.newPost,
        idSender: params.idSender,
        forumId: params.forumId,
      });
    });

    socket.on('update_vote', async (params: Vote) => {
      console.log(
        `🟢 Mise à jour du vote sur le post avec l'id ${params.postId} (socket: ${socket.id})`
      );
      const result = await voteService.vote({
        postId: params.postId,
        vote: params.vote,
        previousVote: params.previousVote,
      });
      io.emit('update_vote_', result);
    });

    socket.on('getBlockState', () => {
      console.log(`🔄 Client demande l'état du blocage : ${socket.id}`);
      console.log(`Blocage actuel : ${isFrozen}`);
      socket.emit('getBlockState_', { blocked: isFrozen });
    });

    socket.on(
      'toggleBlock',
      (params: { sourcePage: string; idSender: string }) => {
        isFrozen = !isFrozen;
        io.emit('toggleBlock_', { ...params, blocked: isFrozen });
      }
    );
  });
}
