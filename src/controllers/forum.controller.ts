import { Request, Response } from 'express';
import { ForumService } from '../services/forum.service';
import { PostService } from '../services/post.service';

export const findAllByIdPeriode = async (req: Request, res: Response) => {
  const forumService = new ForumService();

  try {
    const { id } = req.params;
    const forums = await forumService.findAllByIdPeriode(id);
    res.status(200).json(forums);
  } catch (error) {
    console.error('Error fetching forums:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteById = async (req: Request, res: Response) => {
  const postService = new PostService();
  const forumService = new ForumService();

  try {
    const { id } = req.params;
    await postService.deleteAllByIdForum(id);
    await forumService.deleteById(id);
    res
      .status(200)
      .json({ message: 'Forum and any related posts deleted successfully' });
  } catch (error) {
    console.error('Error deleting forum:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const findAll = async (req: Request, res: Response) => {
  const forumService = new ForumService();

  try {
    const forums = await forumService.findAll();
    res.status(200).json(forums);
  } catch (error) {
    console.error('Error fetching all forums:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const addMany = async (req: Request, res: Response) => {
  const forumService = new ForumService();

  const { idPeriode, rows } = req.body;

  for (const row of rows) {
    if (
      !row.pedagogicalResponsible ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.pedagogicalResponsible)
    ) {
      res.status(400).json({ message: 'Invalid email format' });
      return;
    }
  }

  try {
    const createdForums = await forumService.createMany({ idPeriode, rows });
    res.status(201).json(createdForums);
  } catch (error) {
    console.error('Error creating forums:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getResume = async (req: Request, res: Response) => {
  const forumService = new ForumService();
  const { id } = req.params;

  try {
    const resume = await forumService.getResumeById(id);

    res.status(200).json({ resume });
  } catch (error) {
    console.error('Error retrieving summary:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateResume = async (req: Request, res: Response) => {
  const forumService = new ForumService();
  const { id } = req.params;
  const { resume } = req.body;

  if (typeof resume !== 'string') {
    res.status(400).json({ message: 'Invalid summary format' });
  }

  try {
    const updated = await forumService.updateResume(id, resume);
    res
      .status(200)
      .json({ message: 'Summary updated successfully', forum: updated });
  } catch (error) {
    console.error('Error updating summary:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const findForumById = async (req: Request, res: Response) => {
  const forumService = new ForumService();
  const { id } = req.params;

  try {
    const forum = await forumService.findForumById(id);
    if (!forum) {
      res.status(404).json({ message: 'Forum not found' });
    }
    res.status(200).json(forum);
  } catch (error) {
    console.error('Error fetching forum by ID:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
