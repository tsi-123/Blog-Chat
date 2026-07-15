import Post from '../models/Post.js';

// @desc    Get all posts (optionally filtered by featuredType or category)
// @route   GET /api/posts
// @access  Public
export const getPosts = async (req, res, next) => {
  try {
    const { featuredType, category } = req.query;
    const filter = { status: 'published' };

    if (featuredType) {
      filter.featuredType = featuredType;
    }
    if (category) {
      filter.category = category;
    }

    const posts = await Post.find(filter).sort({ date: -1 });
    res.json(posts);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single post by ID
// @route   GET /api/posts/:id
// @access  Public
export const getPostById = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      res.status(404);
      throw new Error('Post not found');
    }
    res.json(post);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new post
// @route   POST /api/posts
// @access  Public
export const createPost = async (req, res, next) => {
  try {
    const { title, description, image, category, featuredType, date, status } = req.body;

    const post = new Post({
      title,
      description,
      image,
      category,
      featuredType,
      date,
      status,
    });

    const createdPost = await post.save();
    res.status(201).json(createdPost);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a post
// @route   PUT /api/posts/:id
// @access  Public
export const updatePost = async (req, res, next) => {
  try {
    const { title, description, image, category, featuredType, date, status } = req.body;

    const post = await Post.findById(req.params.id);

    if (!post) {
      res.status(404);
      throw new Error('Post not found');
    }

    post.title = title !== undefined ? title : post.title;
    post.description = description !== undefined ? description : post.description;
    post.image = image !== undefined ? image : post.image;
    post.category = category !== undefined ? category : post.category;
    post.featuredType = featuredType !== undefined ? featuredType : post.featuredType;
    post.date = date !== undefined ? date : post.date;
    post.status = status !== undefined ? status : post.status;

    const updatedPost = await post.save();
    res.json(updatedPost);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a post
// @route   DELETE /api/posts/:id
// @access  Public
export const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      res.status(404);
      throw new Error('Post not found');
    }

    await Post.deleteOne({ _id: req.params.id });
    res.json({ message: 'Post removed successfully' });
  } catch (error) {
    next(error);
  }
};
