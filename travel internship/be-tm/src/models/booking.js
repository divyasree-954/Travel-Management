const mongoose = require('mongoose');
const bookingSchema = new mongoose.Schema({
  destination: String,
  peopleCount: Number,
  arrivalDate: Date,
  leavingDate: Date,
  userDetails: String,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
});
module.exports = mongoose.model('Booking', bookingSchema);
