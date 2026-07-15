import express from 'express';
import {
  getComments,
  createComment,
  deleteComment,
} from '../controllers/commentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getComments)
  .post(protect, createComment);

router.route('/:id')
  .delete(deleteComment);

export default router;
