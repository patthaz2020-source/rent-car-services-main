const express = require('express');
const router = express.Router();
const {
  createBooking,
  getBookings,
  getBooking,
  updateBookingStatus,
  deleteBooking,
} = require('../controllers/bookingController');
const auth = require('../middleware/auth');
const {
  validateCreateBooking,
  validateUpdateBookingStatus,
} = require('../validators/bookingValidator');

router.post('/', validateCreateBooking, createBooking);
router.get('/', auth, getBookings);
router.get('/:id', auth, getBooking);
router.patch('/:id/status', auth, validateUpdateBookingStatus, updateBookingStatus);
router.delete('/:id', auth, deleteBooking);

module.exports = router;

