const express = require('express');
const asyncHandler = require('express-async-handler');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

function generateToken(userId) {
  const payload = { id: userId };
  const secret = process.env.JWT_SECRET;
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  return jwt.sign(payload, secret, { expiresIn });
}

// @route POST /api/auth/register
// @desc Register user
router.post('/register', asyncHandler(async (req, res) => {
  const { name, email, password, phoneNumber } = req.body;
  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Name, email and password are required');
  }
  const existing = await User.findOne({ email });
  if (existing) {
    res.status(400);
    throw new Error('User already exists with that email');
  }
  const user = await User.create({ name, email, password, phoneNumber });
  res.status(201).json(user);
}));

// @route POST /api/auth/login
// @desc Login user, set JWT cookie
router.post('/login', asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400);
    throw new Error('Email and password required');
  }
  const user = await User.findOne({ email });
  if (!user) {
    res.status(401);
    throw new Error('Invalid credentials');
  }
  const isMatch = await user.matchPassword(password);
  if (!isMatch) {
    res.status(401);
    throw new Error('Invalid credentials');
  }
  const token = generateToken(user._id);
  const cookieName = process.env.COOKIE_NAME || 'token';
  const isProd = process.env.NODE_ENV === 'production';
  res.cookie(cookieName, token, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
  });
  res.json({ message: 'Logged in' });
}));

// @route POST /api/auth/logout
router.post('/logout', asyncHandler(async (req, res) => {
  const cookieName = process.env.COOKIE_NAME || 'token';
  res.clearCookie(cookieName, {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    secure: process.env.NODE_ENV === 'production'
  });
  res.json({ message: 'Logged out' });
}));

module.exports = router;
