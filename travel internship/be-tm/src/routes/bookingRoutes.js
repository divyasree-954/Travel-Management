const express = require('express');
const router = express.Router();
const Booking = require('../models/booking');
const auth = require('../middleware/authMiddleware');
// @route   POST /bookings/book
// @desc    Book a tour
// @access  Private
router.post('/book', auth, async (req, res) => {
  const { destination, peopleCount, arrivalDate, leavingDate, userDetails } = req.body;
  if (!destination || !peopleCount || !arrivalDate || !leavingDate || !userDetails) {
    return res.status(400).json({ msg: 'Please fill in all fields' });
  }
  try {
    const newBooking = new Booking({
      user: req.user.id, // Set in auth middleware from JWT
      destination,
      peopleCount,
      arrivalDate,
      leavingDate,
      userDetails
    });
    await newBooking.save();
    res.status(201).json({ msg: 'Booking successful', booking: newBooking });
  } catch (err) {
    console.error('Booking error:', err);
    res.status(500).json({ msg: 'Server error' });
  }
});
module.exports = router;
