const Booking = require('../models/booking');
const User = require('../models/User');
exports.bookTour = async (req, res) => {
  try {
    const { destination, peopleCount, arrivalDate, leavingDate, userDetails } = req.body;
    const userId = req.user.id;
    const booking = await Booking.create({
      destination,
      peopleCount,
      arrivalDate,
      leavingDate,
      userDetails,
      user: userId
    });
    res.status(201).json({ msg: 'Booking successful', booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Booking failed' });
  }
};
