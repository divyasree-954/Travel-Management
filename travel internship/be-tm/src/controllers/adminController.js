const User = require('../models/User');
const Booking = require('../models/booking');
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}, 'name email'); // Only return name and email
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: 'Error fetching users' });
  }
};
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({}, 'name email packageName');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ msg: 'Error fetching bookings' });
  }
};
