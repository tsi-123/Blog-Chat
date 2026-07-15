import Comment from '../models/Comment.js';

// @desc    Get all comments
// @route   GET /api/comments
// @access  Public
export const getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find().sort({ date: -1 });
    res.json(comments);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new comment
// @route   POST /api/comments
// @access  Public
export const createComment = async (req, res, next) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      res.status(400);
      throw new Error('Comment text is required');
    }

    const comment = new Comment({
      text: text.trim(),
    });

    const createdComment = await comment.save();
    res.status(201).json(createdComment);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a comment
// @route   DELETE /api/comments/:id
// @access  Public
export const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      res.status(404);
      throw new Error('Comment not found');
    }

    await Comment.deleteOne({ _id: req.params.id });
    res.json({ message: 'Comment removed successfully' });
  } catch (error) {
    next(error);
  }
};
