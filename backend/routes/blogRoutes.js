
const express = require('express');
const router = express.Router();

const Blog = require('../models/Blog');
const authMiddleware = require('../middleware/authMiddleware');

// GET ALL BLOGS
router.get('/', async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate('author', 'name')
      .sort({ createdAt: -1 });

    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET SINGLE BLOG
router.get('/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)
      .populate('author', 'name');

    if (!blog) {
      return res.status(404).json({
        message: 'Blog not found.'
      });
    }

    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// CREATE BLOG
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, content, category, image } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: 'Title and content are required.'
      });
    }

    const blog = await Blog.create({
      title: title.trim(),
      content,
      category: category || 'General',
      image: image || '',
      author: req.user.id
    });

    const savedBlog = await Blog.findById(blog._id)
      .populate('author', 'name');

    res.status(201).json({
      message: 'Blog published successfully!',
      blog: savedBlog
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE BLOG
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        message: 'Blog not found.'
      });
    }

    if (blog.author.toString() !== req.user.id) {
      return res.status(403).json({
        message: 'You can only edit your own blogs.'
      });
    }

    const { title, content, category, image } = req.body;

    if (title !== undefined) blog.title = title.trim();
    if (content !== undefined) blog.content = content;
    if (category !== undefined) blog.category = category;
    if (image !== undefined) blog.image = image;

    await blog.save();

    const updatedBlog = await Blog.findById(blog._id)
      .populate('author', 'name');

    res.json({
      message: 'Blog updated successfully!',
      blog: updatedBlog
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE BLOG
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        message: 'Blog not found.'
      });
    }

    if (blog.author.toString() !== req.user.id) {
      return res.status(403).json({
        message: 'You can only delete your own blogs.'
      });
    }

    await blog.deleteOne();

    res.json({
      message: 'Blog deleted successfully!'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
