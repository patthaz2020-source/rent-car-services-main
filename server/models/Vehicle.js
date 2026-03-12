const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Vehicle name is required'],
      trim: true,
    },
    brand: {
      type: String,
      trim: true,
    },
    model: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      enum: ['Luxury', 'Offroad', 'Vintage'],
      trim: true,
    },
    year: {
      type: Number,
    },
    pricePerDay: {
      type: Number,
      required: [true, 'Price per day is required'],
      min: [0, 'Price must be positive'],
    },
    transmission: {
      type: String,
      enum: ['Auto', 'Manual'],
      required: true,
    },
    fuelType: {
      type: String,
      enum: ['Petrol', 'Diesel', 'Hybrid', 'Electric'],
      required: true,
    },
    seats: {
      type: Number,
      min: [1, 'Seats must be at least 1'],
    },
    features: {
      type: [String],
      default: [],
    },
    imageUrl: {
      type: String,
      trim: true,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    imageFileId: { type: mongoose.Schema.Types.ObjectId, required: false },
imageMimeType: { type: String, required: false },

  },
  {
    timestamps: true,
  }
  
);

module.exports = mongoose.model('Vehicle', vehicleSchema);

