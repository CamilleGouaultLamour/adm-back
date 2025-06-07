export interface Vote {
  postId: string;
  vote: 'up' | 'down' | 'cancel';
  previousVote: 'up' | 'down' | null;
}
