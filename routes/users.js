const express = require('express');
const asyncHandler = require('express-async-handler');
const authMiddleware = require('../middleware/authMiddleware');
const User = require('../models/User');

const router = express.Router();

// GET /api/users/me - get logged in user's profile
router.get('/me', authMiddleware, asyncHandler(async (req, res) => {
  res.json(req.user);
}));

// PUT /api/users/me - update profile
router.put('/me', authMiddleware, asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  const { name, phoneNumber } = req.body;
  if (name) user.name = name;
  if (phoneNumber) user.phoneNumber = phoneNumber;
  await user.save();
  res.json(user);
}));

module.exports = router;
