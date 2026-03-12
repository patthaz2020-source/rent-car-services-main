// Mock data for development/testing when backend is not available

const mockVehicles = [
  {
    _id: '1',
    name: 'BMW 5 Series',
    brand: 'BMW',
    model: '5 Series',
    category: 'Luxury',
    transmission: 'Auto',
    fuelType: 'Petrol',
    seats: 5,
    pricePerDay: 45000, // Price in LKR
    imageUrl: '/src/assets/mock/vehicle-1.jpg',
    features: ['GPS Navigation', 'Leather Seats', 'Sunroof', 'Bluetooth'],
    description: 'Premium luxury sedan with advanced features.',
  },
  {
    _id: '2',
    name: 'Mercedes-Benz S-Class',
    brand: 'Mercedes-Benz',
    model: 'S-Class',
    category: 'Luxury',
    transmission: 'Auto',
    fuelType: 'Petrol',
    seats: 5,
    pricePerDay: 60000, // Price in LKR
    imageUrl: '/src/assets/mock/vehicle-2.jpg',
    features: ['Premium Sound', 'Massage Seats', 'Panoramic Roof', 'Wireless Charging'],
    description: 'Ultra-luxury sedan with cutting-edge technology.',
  },
  {
    _id: '3',
    name: 'Jeep Wrangler',
    brand: 'Jeep',
    model: 'Wrangler',
    category: 'Offroad',
    transmission: 'Manual',
    fuelType: 'Petrol',
    seats: 5,
    pricePerDay: 36000, // Price in LKR
    imageUrl: '/src/assets/mock/vehicle-3.jpg',
    features: ['4WD', 'Off-road Tires', 'Winch', 'Roof Rack'],
    description: 'Rugged off-road vehicle for adventure seekers.',
  },
  {
    _id: '4',
    name: 'Land Rover Defender',
    brand: 'Land Rover',
    model: 'Defender',
    category: 'Offroad',
    transmission: 'Auto',
    fuelType: 'Diesel',
    seats: 7,
    pricePerDay: 54000, // Price in LKR
    imageUrl: '/src/assets/mock/vehicle-4.jpg',
    features: ['4WD', 'Terrain Response', 'Air Suspension', 'Towing Package'],
    description: 'Premium off-road SUV with exceptional capabilities.',
  },
  {
    _id: '5',
    name: '1965 Ford Mustang',
    brand: 'Ford',
    model: 'Mustang',
    category: 'Vintage',
    transmission: 'Manual',
    fuelType: 'Petrol',
    seats: 4,
    pricePerDay: 75000, // Price in LKR
    imageUrl: '/src/assets/mock/vehicle-5.jpg',
    features: ['Classic Design', 'V8 Engine', 'Convertible', 'Restored Interior'],
    description: 'Classic American muscle car, perfectly restored.',
  },
  {
    _id: '6',
    name: '1967 Chevrolet Impala',
    brand: 'Chevrolet',
    model: 'Impala',
    category: 'Vintage',
    transmission: 'Auto',
    fuelType: 'Petrol',
    seats: 6,
    pricePerDay: 66000, // Price in LKR
    imageUrl: '/src/assets/mock/vehicle-6.jpg',
    features: ['Classic Styling', 'Spacious Interior', 'Chrome Details', 'Original Radio'],
    description: 'Iconic vintage sedan perfect for special events.',
  },
  {
    _id: '7',
    name: 'Audi A8',
    brand: 'Audi',
    model: 'A8',
    category: 'Luxury',
    transmission: 'Auto',
    fuelType: 'Hybrid',
    seats: 5,
    pricePerDay: 51000, // Price in LKR
    imageUrl: '/src/assets/mock/vehicle-7.jpg',
    features: ['Quattro AWD', 'Virtual Cockpit', 'B&O Sound', 'Adaptive Cruise'],
    description: 'Executive luxury sedan with advanced technology.',
  },
  {
    _id: '8',
    name: 'Toyota Land Cruiser',
    brand: 'Toyota',
    model: 'Land Cruiser',
    category: 'Offroad',
    transmission: 'Auto',
    fuelType: 'Diesel',
    seats: 8,
    pricePerDay: 48000, // Price in LKR
    imageUrl: '/src/assets/mock/vehicle-8.jpg',
    features: ['4WD', 'KDSS Suspension', 'Multi-Terrain Select', 'Crawl Control'],
    description: 'Reliable off-road vehicle for any terrain.',
  },
];

const mockServices = [
  {
    _id: '1',
    title: 'Wedding Rentals',
    icon: '💐',
    description: 'Make your special day unforgettable with our premium wedding car collection. Elegant vehicles for your perfect wedding.',
    imageUrl: '/src/assets/mock/service-wedding.jpg',
  },
  {
    _id: '2',
    title: 'Chauffeur Service',
    icon: '👔',
    description: 'Professional chauffeur service for business meetings, events, and special occasions. Experienced drivers at your service.',
    imageUrl: '/src/assets/mock/service-chauffeur.jpg',
  },
  {
    _id: '3',
    title: 'Airport Dropoff & Pickup',
    icon: '✈️',
    description: 'Reliable airport transfer service. We ensure you reach your flight on time with comfortable and safe transportation.',
    imageUrl: '/src/assets/mock/service-airport.jpg',
  },
  {
    _id: '4',
    title: 'Car Rentals',
    icon: '🚗',
    description: 'Flexible car rental options for daily, weekly, or monthly use. Choose from our wide range of well-maintained vehicles.',
    imageUrl: '/src/assets/mock/service-rental.jpg',
  },
];

// Mock API functions
export const getVehicles = () => {
  return Promise.resolve({ data: { data: mockVehicles } });
};

export const getVehicleById = (id) => {
  const vehicle = mockVehicles.find(v => v._id === id || v.id === id);
  return Promise.resolve({ data: { data: vehicle } });
};

export const getVehiclesByCategory = (category) => {
  const filtered = mockVehicles.filter(v => {
    const vehicleCategory = (v.category || '').toLowerCase();
    return vehicleCategory.includes(category.toLowerCase());
  });
  return Promise.resolve({ data: { data: filtered } });
};

export const getServices = () => {
  return Promise.resolve({ data: { data: mockServices } });
};

export const createBooking = (data) => {
  // Simulate API call
  return Promise.resolve({
    data: {
      success: true,
      message: 'Booking request submitted successfully',
      data: { ...data, _id: Date.now().toString() },
    },
  });
};

