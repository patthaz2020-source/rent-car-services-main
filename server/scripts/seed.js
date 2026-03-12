require('dotenv').config();
const mongoose = require('mongoose');
const Service = require('../models/Service');
const Vehicle = require('../models/Vehicle');
const connectDB = require('../config/db');

const seedData = async () => {
  try {
    // Connect to database
    await connectDB();

    // Clear existing data
    await Service.deleteMany({});
    await Vehicle.deleteMany({});
    console.log('Cleared existing data');

    // Seed Services - Exact 4 items
    const services = [
      {
        title: 'Wedding Rentals',
        description:
          'Make your special day unforgettable with our premium wedding car collection. Elegant vehicles for your perfect wedding.',
        icon: '💐',
        isActive: true,
      },
      {
        title: 'Chauffeur Service',
        description:
          'Professional chauffeur service for business meetings, events, and special occasions. Experienced drivers at your service.',
        icon: '👔',
        isActive: true,
      },
      {
        title: 'Airport Dropoff & Pickup',
        description:
          'Reliable airport transfer service. We ensure you reach your flight on time with comfortable and safe transportation.',
        icon: '✈️',
        isActive: true,
      },
      {
        title: 'Car Rentals',
        description:
          'Flexible car rental options for daily, weekly, or monthly use. Choose from our wide range of well-maintained vehicles.',
        icon: '🚗',
        isActive: true,
      },
    ];

    const createdServices = await Service.insertMany(services);
    console.log(`Created ${createdServices.length} services`);

    // Seed Vehicles - Categorized into Luxury, Offroad, Vintage
    const vehicles = [
      // Luxury Category
      {
        name: 'BMW 5 Series',
        brand: 'BMW',
        model: '5 Series',
        category: 'Luxury',
        year: 2023,
        pricePerDay: 45000, // Price in LKR
        transmission: 'Auto',
        fuelType: 'Petrol',
        seats: 5,
        features: ['GPS Navigation', 'Leather Seats', 'Sunroof', 'Bluetooth'],
        imageUrl: '/uploads/vehicles/bmw-5-series.jpg',
        isAvailable: true,
      },
      {
        name: 'Mercedes-Benz S-Class',
        brand: 'Mercedes-Benz',
        model: 'S-Class',
        category: 'Luxury',
        year: 2023,
        pricePerDay: 60000, // Price in LKR
        transmission: 'Auto',
        fuelType: 'Petrol',
        seats: 5,
        features: ['Premium Sound', 'Massage Seats', 'Panoramic Roof', 'Wireless Charging'],
        imageUrl: '/uploads/vehicles/mercedes-s-class.jpg',
        isAvailable: true,
      },
      {
        name: 'Audi A8',
        brand: 'Audi',
        model: 'A8',
        category: 'Luxury',
        year: 2023,
        pricePerDay: 51000, // Price in LKR
        transmission: 'Auto',
        fuelType: 'Hybrid',
        seats: 5,
        features: ['Quattro AWD', 'Virtual Cockpit', 'B&O Sound', 'Adaptive Cruise'],
        imageUrl: '/uploads/vehicles/audi-a8.jpg',
        isAvailable: true,
      },
      {
        name: 'BMW 3 Series',
        brand: 'BMW',
        model: '3 Series',
        category: 'Luxury',
        year: 2023,
        pricePerDay: 36000, // Price in LKR
        transmission: 'Auto',
        fuelType: 'Petrol',
        seats: 5,
        features: ['Leather Seats', 'Sunroof', 'Premium Sound', 'Parking Sensors'],
        imageUrl: '/uploads/vehicles/bmw-3-series.jpg',
        isAvailable: true,
      },
      // Offroad Category
      {
        name: 'Jeep Wrangler',
        brand: 'Jeep',
        model: 'Wrangler',
        category: 'Offroad',
        year: 2023,
        pricePerDay: 36000, // Price in LKR
        transmission: 'Manual',
        fuelType: 'Petrol',
        seats: 5,
        features: ['4WD', 'Off-road Tires', 'Winch', 'Roof Rack'],
        imageUrl: '/uploads/vehicles/jeep-wrangler.jpg',
        isAvailable: true,
      },
      {
        name: 'Land Rover Defender',
        brand: 'Land Rover',
        model: 'Defender',
        category: 'Offroad',
        year: 2023,
        pricePerDay: 54000, // Price in LKR
        transmission: 'Auto',
        fuelType: 'Diesel',
        seats: 7,
        features: ['4WD', 'Terrain Response', 'Air Suspension', 'Towing Package'],
        imageUrl: '/uploads/vehicles/land-rover-defender.jpg',
        isAvailable: true,
      },
      {
        name: 'Toyota Land Cruiser',
        brand: 'Toyota',
        model: 'Land Cruiser',
        category: 'Offroad',
        year: 2023,
        pricePerDay: 48000, // Price in LKR
        transmission: 'Auto',
        fuelType: 'Diesel',
        seats: 8,
        features: ['4WD', 'KDSS Suspension', 'Multi-Terrain Select', 'Crawl Control'],
        imageUrl: '/uploads/vehicles/toyota-land-cruiser.jpg',
        isAvailable: true,
      },
      // Vintage Category
      {
        name: '1965 Ford Mustang',
        brand: 'Ford',
        model: 'Mustang',
        category: 'Vintage',
        year: 1965,
        pricePerDay: 75000, // Price in LKR
        transmission: 'Manual',
        fuelType: 'Petrol',
        seats: 4,
        features: ['Classic Design', 'V8 Engine', 'Convertible', 'Restored Interior'],
        imageUrl: '/uploads/vehicles/ford-mustang-1965.jpg',
        isAvailable: true,
      },
      {
        name: '1967 Chevrolet Impala',
        brand: 'Chevrolet',
        model: 'Impala',
        category: 'Vintage',
        year: 1967,
        pricePerDay: 66000, // Price in LKR
        transmission: 'Auto',
        fuelType: 'Petrol',
        seats: 6,
        features: ['Classic Styling', 'Spacious Interior', 'Chrome Details', 'Original Radio'],
        imageUrl: '/uploads/vehicles/chevrolet-impala-1967.jpg',
        isAvailable: true,
      },
    ];

    const createdVehicles = await Vehicle.insertMany(vehicles);
    console.log(`Created ${createdVehicles.length} vehicles`);

    console.log('Seed data created successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();

