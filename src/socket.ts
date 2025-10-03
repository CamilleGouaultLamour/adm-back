import { Server as HTTPServer } from 'http';
import { Server as SocketIOServer, Socket } from 'socket.io';
import { Post } from './data/post';
import { VoteService } from './services/vote.service';
import { Vote } from './data/vote';
import { PostService } from './services/post.service';

let io: SocketIOServer;
const voteService = new VoteService();
const postService = new PostService();

const frozenStateByForumId: Record<string, boolean> = {};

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
    socket.on(
      'new_post',
      (params: { newPost: Post; idSender: string; forumId: string }) => {
        console.log(
          `🟢 Nouveau post reçu de ${params.idSender} (socket: ${socket.id})`
        );
        io.emit('new_post_', {
          newPost: params.newPost,
          idSender: params.idSender,
          forumId: params.forumId,
        });
      }
    );

    socket.on('delete_post', async (params: { postId: string }) => {
      console.log(
        `[socket:delete_post] Suppression du post ${params.postId} (socket: ${socket.id})`
      );
      await postService.deleteById(params.postId);
      io.emit('delete_post_', {
        postId: params.postId,
      });
    });

    socket.on('select_post', async ({ postId }: { postId: string }) => {
      console.log(`[socket:select_post] Toggle sélection du post ${postId}`);
      try {
        const updatedPost = await postService.togglePostSelection(postId);

        io.emit('select_post_', {
          postId: updatedPost.id,
          isSelected: updatedPost.isSelected,
        });
      } catch (error) {
        console.error(`❌ Erreur lors du toggle de sélection :`, error);
      }
    });

    socket.on('update_vote', async (params: Vote & { voterId: string }) => {
      console.log(
        `[socket:update_vote] Tentative de vote sur le post ${params.postId} par ${params.voterId} (socket: ${socket.id})`
      );

      const result = await voteService.checkVote(
        {
          postId: params.postId,
          vote: params.vote,
          previousVote: params.previousVote,
        },
        params.voterId
      );

      if (result) {
        io.emit('update_vote_', result);
      }
    });

    socket.on('getBlockState', ({ forumId }) => {
      const isFrozen = frozenStateByForumId[forumId] ?? false;
      console.log(
        `🔄 Client demande l'état du blocage pour forum ${forumId} : ${isFrozen}`
      );
      socket.emit('getBlockState_', { forumId, blocked: isFrozen });
    });

    socket.on(
      'toggleBlock',
      (params: { forumId: string; sourcePage: string; idSender: string }) => {
        const current = frozenStateByForumId[params.forumId] ?? false;
        const newState = !current;
        frozenStateByForumId[params.forumId] = newState;

        console.log(
          `🛑 Blocage mis à jour pour forum ${params.forumId} : ${newState}`
        );

        io.emit('toggleBlock_', {
          ...params,
          blocked: newState,
        });
      }
    );
  });
}
