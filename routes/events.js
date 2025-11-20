const express = require('express');
const asyncHandler = require('express-async-handler');
const authMiddleware = require('../middleware/authMiddleware');
const Event = require('../models/Event');

const router = express.Router();

// GET /api/events - read all events (protected)
router.get('/', authMiddleware, asyncHandler(async (req, res) => {
  const events = await Event.find().populate('creator', 'name email');
  res.json(events);
}));

// POST /api/events - create event
router.post('/', authMiddleware, asyncHandler(async (req, res) => {
  const { title, description, date, time, location, organizerName, eventBanner } = req.body;
  if (!title) {
    res.status(400);
    throw new Error('Title is required');
  }
  const ev = await Event.create({
    title, description, date, time, location, organizerName, eventBanner, creator: req.user._id
  });
  res.status(201).json(ev);
}));

// GET /api/events/:id - single event
router.get('/:id', authMiddleware, asyncHandler(async (req, res) => {
  const ev = await Event.findById(req.params.id).populate('creator', 'name email');
  if (!ev) {
    res.status(404);
    throw new Error('Event not found');
  }
  const evObj = ev.toObject();
  evObj.canEdit = ev.creator && ev.creator._id && ev.creator._id.toString() === req.user._id.toString();
  res.json(evObj);
}));

// PUT /api/events/:id - update (only creator)
router.put('/:id', authMiddleware, asyncHandler(async (req, res) => {
  const ev = await Event.findById(req.params.id);
  if (!ev) {
    res.status(404);
    throw new Error('Event not found');
  }
  if (ev.creator.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to update this event');
  }
  const { title, description, date, time, location, organizerName, eventBanner } = req.body;
  if (title !== undefined) ev.title = title;
  if (description !== undefined) ev.description = description;
  if (date !== undefined) ev.date = date;
  if (time !== undefined) ev.time = time;
  if (location !== undefined) ev.location = location;
  if (organizerName !== undefined) ev.organizerName = organizerName;
  if (eventBanner !== undefined) ev.eventBanner = eventBanner;
  await ev.save();
  res.json(ev);
}));

// DELETE /api/events/:id - delete (only creator)
router.delete('/:id', authMiddleware, asyncHandler(async (req, res) => {
  const ev = await Event.findById(req.params.id);
  if (!ev) {
    res.status(404);
    throw new Error('Event not found');
  }
  if (ev.creator.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to delete this event');
  }
  await ev.deleteOne();
  res.json({ message: 'Event deleted' });
}));

module.exports = router;
