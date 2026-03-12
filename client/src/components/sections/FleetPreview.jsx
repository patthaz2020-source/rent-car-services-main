import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { formatPrice } from '../../utils/format';
import useCurrency from '../../hooks/useCurrency';

const FleetPreview = ({ vehicles = [] }) => {
  useCurrency();
  const displayVehicles = vehicles.slice(0, 6);

  const getCategoryVariant = (category) => {
    const categoryLower = category?.toLowerCase() || '';
    if (categoryLower.includes('luxury')) return 'luxury';
    if (categoryLower.includes('offroad')) return 'offroad';
    if (categoryLower.includes('vintage')) return 'vintage';
    return 'default';
  };

  return (
    <section id="fleet" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Dark Block */}
          <div className="lg:col-span-2 bg-dark text-white p-8 md:p-12 rounded-lg flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">VEHICLE FLEET</h2>
            <p className="text-gray-300 text-lg mb-8">
              Explore our extensive collection of premium vehicles. From luxury sedans to rugged
              offroad vehicles and classic vintage cars, we have something for every occasion.
            </p>
            <Link to="/vehicle-fleet">
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-dark"
              >
                View All Vehicles
              </Button>
            </Link>
          </div>

          {/* Right: Vehicle Grid */}
          <div className="lg:col-span-3">
            {displayVehicles.length === 0 ? (
              <div className="text-center py-12 text-gray-500">No vehicles available</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayVehicles.map((vehicle) => {
                  const vehicleId = vehicle._id || vehicle.id;

                  // ✅ GridFS image support
                  const imageUrl = vehicle.imageFileId
                    ? `${import.meta.env.VITE_API_URL}/api/vehicles/${vehicleId}/image`
                    : `/src/assets/placeholders/vehicle-${(vehicleId || 1) % 8 + 1}.svg`;

                  return (
                    <div
                      key={vehicleId}
                      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                    >
                      <img
                        src={imageUrl}
                        alt={vehicle.name}
                        className="w-full h-48 object-cover"
                        onError={(e) => {
                          e.target.src = `/src/assets/placeholders/vehicle-${(vehicleId || 1) % 8 + 1}.svg`;
                        }}
                      />

                      <div className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{vehicle.name}</h3>
                          {vehicle.category && (
                            <Badge variant={getCategoryVariant(vehicle.category)}>
                              {vehicle.category}
                            </Badge>
                          )}
                        </div>

                        <div className="text-2xl font-bold text-primary mb-4">
                          {formatPrice(vehicle.pricePerDay)}
                          <span className="text-sm text-gray-600 font-normal">/day</span>
                        </div>

                        <div className="flex gap-2">
                          <Link
                            to={`/vehicle/${vehicleId}`}
                            className="flex-1 text-center text-primary hover:text-primary-dark font-medium text-sm py-2 border border-primary rounded hover:bg-primary hover:text-white transition-colors"
                          >
                            Read More
                          </Link>

                          <Link to={`/booking?vehicleId=${vehicleId}`} className="flex-1">
                            <Button variant="primary" size="sm" className="w-full">
                              Book
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FleetPreview;
