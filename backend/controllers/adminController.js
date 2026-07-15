import Post from '../models/Post.js';
import Category from '../models/Category.js';
import User from '../models/User.js';

// @desc    Get dashboard statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getStats = async (req, res, next) => {
  try {
    const totalPosts = await Post.countDocuments();
    const publishedPosts = await Post.countDocuments({ status: 'published' });
    const draftPosts = await Post.countDocuments({ status: 'draft' });
    const categoriesCount = await Category.countDocuments();
    const usersCount = await User.countDocuments();

    res.json({
      totalPosts,
      publishedPosts,
      draftPosts,
      categoriesCount,
      usersCount,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all posts with admin search, filter, and sort
// @route   GET /api/admin/posts
// @access  Private/Admin
export const getAdminPosts = async (req, res, next) => {
  try {
    const { search, category, status, sortBy, order } = req.query;
    const filter = {};

    // Search query (title or description)
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Category filter
    if (category) {
      filter.category = category;
    }

    // Status filter
    if (status) {
      filter.status = status;
    }

    // Sorting
    let sortOptions = { date: -1 }; // default sorting
    if (sortBy) {
      const sortOrder = order === 'asc' ? 1 : -1;
      sortOptions = { [sortBy]: sortOrder };
    }

    const posts = await Post.find(filter).sort(sortOptions);
    res.json(posts);
  } catch (error) {
    next(error);
  }
};
