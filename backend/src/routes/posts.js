const express = require('express');
const Post = require('../models/Post');
const verifyToken = require('../middleware/authMiddleware');

const router = express.Router();

// Create a post
router.post('/', verifyToken, async (req, res) => {
  try {
    const newPost = new Post({
      title: req.body.title,
      content: req.body.content,
      userId: req.userId
    });
    const savedPost = await newPost.save();
    res.json(savedPost);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all posts
router.get('/', verifyToken, async (req, res) => {
  try {
    const posts = await Post.find({ userId: req.userId });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update a post
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const updatedPost = await Post.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { $set: req.body },
      { new: true }
    );
    res.json(updatedPost);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete a post
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    await Post.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    res.json({ message: 'Post deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
