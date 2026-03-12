const { z } = require('zod');

const createBookingSchema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters').trim(),
  phone: z.string()
    .min(1, 'Phone number is required')
    .regex(/^(\+94|0)?[0-9]{9}$|^[0-9]{9,15}$/, 'Invalid phone number format')
    .trim(),
  email: z.string().email('Invalid email address').trim(),
  pickupLocation: z.string().min(1, 'Pickup location is required').trim(),
  pickupDate: z.string().or(z.date()).transform((val) => {
    const date = new Date(val);
    date.setHours(0, 0, 0, 0);
    return date;
  }).refine((date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date >= today;
  }, {
    message: 'Pickup date must be today or in the future',
  }),
  dropoffDate: z.string().or(z.date()).transform((val) => {
    const date = new Date(val);
    date.setHours(0, 0, 0, 0);
    return date;
  }),
  vehicleId: z.string().optional(),
  notes: z.string().max(500, 'Notes must be 500 characters or less').trim().optional(),
}).refine((data) => data.dropoffDate > data.pickupDate, {
  message: 'Dropoff date must be after pickup date',
  path: ['dropoffDate'],
});

const updateBookingStatusSchema = z.object({
  status: z.enum(['Pending', 'Confirmed', 'Cancelled'], {
    errorMap: () => ({ message: 'Status must be Pending, Confirmed, or Cancelled' }),
  }),
});

const validateBooking = (schema) => {
  return (req, res, next) => {
    try {
      const validated = schema.parse(req.body);
      req.validatedData = validated;
      next();
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        details: error.errors,
      });
    }
  };
};

module.exports = {
  validateCreateBooking: validateBooking(createBookingSchema),
  validateUpdateBookingStatus: validateBooking(updateBookingStatusSchema),
};

