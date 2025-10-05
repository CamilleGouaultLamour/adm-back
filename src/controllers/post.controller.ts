import { Request, Response } from 'express';
import { PostService } from '../services/post.service';

export const findAllByIdForum = async (req: Request, res: Response) => {
  const postService = new PostService();

  try {
    const { id } = req.params;
    const forums = await postService.findAllByIdForum(id);
    res.status(200).json(forums);
  } catch (error) {
    console.error('Error fetching forums:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const handleCreatePost = async (
  req: Request,
  res: Response
): Promise<void> => {
  const postService = new PostService();
  const { content, idForum } = req.body;

  if (!idForum) {
    res.status(400).json({ message: 'Forum ID is required' });
  }

  if (!content || content.length > 255) {
    res
      .status(400)
      .json({ message: 'Content is required and must be ≤ 255 characters' });
    return;
  }

  try {
    const post = await postService.createPost(content, idForum);

    res.status(201).json(post);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getTopLikedPostsByForumId = async (
  req: Request,
  res: Response
) => {
  const postService = new PostService();

  try {
    const { idForum } = req.params;

    if (!idForum) {
      res.status(400).json({ message: 'Forum ID is required' });
    }

    const topPosts = await postService.getTopLikedPosts(idForum);
    res.status(200).json(topPosts);
  } catch (error) {
    console.error('Error fetching top liked posts:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
