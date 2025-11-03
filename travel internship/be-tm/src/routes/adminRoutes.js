const express = require('express');
const router = express.Router();
const Booking = require('../models/booking');
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');
// GET all users
router.get('/users', authMiddleware, async (req, res) => {
  const users = await User.find({}, 'name email');
  res.json(users);
});
// GET all bookings with user info
router.get('/bookings', authMiddleware, async (req, res) => {
  const bookings = await Booking.find().populate('user', 'name email');
  res.json(bookings);
});
module.exports = router;
