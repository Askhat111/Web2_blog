const Blog = require('../models/blog');

//POST/blogs
const createBlog = async (req, res) => {
  try {
    const { title, body, author } = req.body;
    
    if (!title || !body) {
      return res.status(400).json({ 
        message: 'Title and body are required' 
      });
    }

    const blog = await Blog.create({ title, body, author });
    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//GET/blogs
const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//GET/blogs/:id
const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }
    res.status(200).json(blog);
  } catch (error) {
    res.status(400).json({ message: 'Invalid ID format' });
  }
};

//PUT/blogs/:id
const updateBlog = async (req, res) => {
  try {
    const { title, body, author } = req.body;
    
    if (!title || !body) {
      return res.status(400).json({ 
        message: 'Title and body are required' 
      });
    }

    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      { title, body, author },
      { new: true, runValidators: true }
    );

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    res.status(200).json(blog);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid ID format' });
    }
    res.status(500).json({ message: error.message });
  }
};

//DELETE/blogs/:id
const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ message: 'Invalid ID format' });
  }
};

module.exports = {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog
};
