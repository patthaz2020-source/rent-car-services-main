import { Link } from 'react-router-dom';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { formatPrice } from '../../utils/format';
import useCurrency from '../../hooks/useCurrency';

const VehicleCard = ({ vehicle }) => {
  useCurrency();

  const getCategoryVariant = (category) => {
    const categoryLower = category?.toLowerCase() || '';
    if (categoryLower.includes('luxury')) return 'luxury';
    if (categoryLower.includes('offroad')) return 'offroad';
    if (categoryLower.includes('vintage')) return 'vintage';
    return 'default';
  };

  const vehicleId = vehicle._id || vehicle.id;

  // ✅ GridFS image support
  const imageUrl = vehicle.imageFileId
    ? `${import.meta.env.VITE_API_URL}/api/vehicles/${vehicleId}/image`
    : `/src/assets/placeholders/vehicle-${(vehicleId || 1) % 8 + 1}.svg`;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <div className="relative">
        <img
          src={imageUrl}
          alt={vehicle.name}
          className="w-full h-64 object-cover"
          onError={(e) => {
            e.target.src = `/src/assets/placeholders/vehicle-${(vehicleId || 1) % 8 + 1}.svg`;
          }}
        />
        {vehicle.category && (
          <div className="absolute top-4 right-4">
            <Badge variant={getCategoryVariant(vehicle.category)}>
              {vehicle.category}
            </Badge>
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{vehicle.name}</h3>

        {vehicle.brand && vehicle.model && (
          <p className="text-gray-600 mb-3">
            {vehicle.brand} {vehicle.model}
          </p>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          {vehicle.transmission && (
            <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">
              {vehicle.transmission}
            </span>
          )}
          {vehicle.fuelType && (
            <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">
              {vehicle.fuelType}
            </span>
          )}
          {vehicle.seats && (
            <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">
              {vehicle.seats} Seats
            </span>
          )}
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-3xl font-bold text-primary">
              {formatPrice(vehicle.pricePerDay)}
            </span>
            <span className="text-sm text-gray-600 ml-1">/day</span>
          </div>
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
};

export default VehicleCard;
