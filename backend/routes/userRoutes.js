const express = require('express');
const router = express.Router();
const User = require('../models/user');

// Create
router.post('/add', async (req, res) => {
  try {
    const user = new User(req.body);
    const saved = await user.save();
    return res.status(201).json({ message: 'User registered', user: saved });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ error: err.message });
  }
});

// Read all
router.get('/all', async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    return res.json(users);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// Update
router.put('/update/:id', async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'User not found' });
    return res.json({ message: 'User updated', user: updated });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ error: err.message });
  }
});

// Delete
router.delete('/delete/:id', async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'User not found' });
    return res.json({ message: 'User deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
