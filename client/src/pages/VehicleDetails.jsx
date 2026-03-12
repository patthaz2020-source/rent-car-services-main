import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageHero from '../components/sections/PageHero';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { vehiclesAPI } from '../services/api';
import { formatPrice } from '../utils/format';
import useCurrency from '../hooks/useCurrency';

const VehicleDetails = () => {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  useCurrency(); // Re-render when currency changes

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        const response = await vehiclesAPI.getById(id);
        setVehicle(response.data?.data || response.data);
      } catch (error) {
        console.error('Error fetching vehicle:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicle();
  }, [id]);

  const getCategoryVariant = (category) => {
    const categoryLower = category?.toLowerCase() || '';
    if (categoryLower.includes('luxury')) return 'luxury';
    if (categoryLower.includes('offroad')) return 'offroad';
    if (categoryLower.includes('vintage')) return 'vintage';
    return 'default';
  };

  if (loading) {
    return (
      <>
        <PageHero title="Loading..." />
        <div className="text-center py-12">Loading vehicle details...</div>
      </>
    );
  }

  if (!vehicle) {
    return (
      <>
        <PageHero title="Vehicle Not Found" />
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">The vehicle you're looking for doesn't exist.</p>
          <Link to="/vehicle-fleet">
            <Button variant="primary">Back to Fleet</Button>
          </Link>
        </div>
      </>
    );
  }

  const mainImage = vehicle?.imageFileId
  ? `${import.meta.env.VITE_API_URL}/api/vehicles/${vehicle._id}/image`
  : `/src/assets/placeholders/vehicle-${(vehicle._id || vehicle.id || 1) % 8 + 1}.svg`;

  return (
    <>
      <PageHero
        title={vehicle.name}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Vehicle Fleet', href: '/vehicle-fleet' },
          { label: vehicle.name },
        ]}
      />
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Images */}
            <div>
              <div className="mb-4">
                <img
                  src={mainImage}
                  alt={vehicle.name}
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                  onError={(e) => {
                    e.target.src = `/src/assets/placeholders/vehicle-${(vehicle._id || vehicle.id || 1) % 8 + 1}.svg`;
                  }}
                />
              </div>
              {/* Gallery thumbnails (placeholder) */}
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={mainImage}
                    alt={`${vehicle.name} view ${i}`}
                    className="w-full h-20 object-cover rounded cursor-pointer hover:opacity-75 transition-opacity"
                  />
                ))}
              </div>
            </div>

            {/* Right: Specs */}
            <div>
              <div className="mb-6">
                {vehicle.category && (
                  <Badge variant={getCategoryVariant(vehicle.category)} className="mb-4">
                    {vehicle.category}
                  </Badge>
                )}
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{vehicle.name}</h2>
                {vehicle.brand && vehicle.model && (
                  <p className="text-xl text-gray-600 mb-4">{vehicle.brand} {vehicle.model}</p>
                )}
                <div className="text-4xl font-bold text-primary mb-6">
                  {formatPrice(vehicle.pricePerDay)}<span className="text-lg text-gray-600 font-normal">/day</span>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="text-xl font-semibold mb-4">Vehicle Specifications</h3>
                <div className="grid grid-cols-2 gap-4">
                  {vehicle.transmission && (
                    <div>
                      <span className="text-gray-600">Transmission:</span>
                      <span className="ml-2 font-semibold">{vehicle.transmission}</span>
                    </div>
                  )}
                  {vehicle.fuelType && (
                    <div>
                      <span className="text-gray-600">Fuel Type:</span>
                      <span className="ml-2 font-semibold">{vehicle.fuelType}</span>
                    </div>
                  )}
                  {vehicle.seats && (
                    <div>
                      <span className="text-gray-600">Seats:</span>
                      <span className="ml-2 font-semibold">{vehicle.seats}</span>
                    </div>
                  )}
                  {vehicle.category && (
                    <div>
                      <span className="text-gray-600">Category:</span>
                      <span className="ml-2 font-semibold">{vehicle.category}</span>
                    </div>
                  )}
                </div>
              </div>

              {vehicle.features && vehicle.features.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-4">Features</h3>
                  <ul className="grid grid-cols-2 gap-2">
                    {vehicle.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <span className="text-primary mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {vehicle.description && (
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-4">Description</h3>
                  <p className="text-gray-600">{vehicle.description}</p>
                </div>
              )}

              <Link to={`/booking?vehicleId=${vehicle._id || vehicle.id}`}>
                <Button variant="primary" size="lg" className="w-full">
                  Request Booking
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default VehicleDetails;

