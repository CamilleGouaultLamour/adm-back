import { Server as HTTPServer } from 'http';
import { Server as SocketIOServer, Socket } from 'socket.io';
import { Post } from './data/post';
import { VoteService } from './services/vote.service';
import { Vote } from './data/vote';
import { PostService } from './services/post.service';

let io: SocketIOServer;
let isFrozen = false;
const voteService = new VoteService();
const postService = new PostService();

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
        `[socket:new_post] Nouveau post reçu de ${params.idSender} (socket: ${socket.id})`
      );
      io.emit('new_post_', {
        newPost: params.newPost,
        idSender: params.idSender,
        forumId: params.forumId,
      });
    });

    socket.on('delete_post', async (params: { postId: string }) => {
      console.log(`[socket:delete_post] Suppression du post ${params.postId} (socket: ${socket.id})`);
      await postService.deleteById(params.postId);
        io.emit('delete_post_', {
          postId: params.postId,
      });
    });

    socket.on('update_vote', async (params: Vote) => {
      console.log(
        `[socket:update_vote] Mise à jour du vote sur le post avec l'id ${params.postId} (socket: ${socket.id})`
      );
      const result = await voteService.vote({
        postId: params.postId,
        vote: params.vote,
        previousVote: params.previousVote,
      });
      io.emit('update_vote_', result);
    });

    socket.on('getBlockState', () => {
      console.log(`[socket:getBlockState] Client demande l'état du blocage : ${socket.id}`);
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
