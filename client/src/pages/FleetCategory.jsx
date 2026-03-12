import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import PageHero from '../components/sections/PageHero';
import FleetListing from '../components/fleet/FleetListing';
import { vehiclesAPI } from '../services/api';

const FleetCategory = () => {
  const { categorySlug } = useParams();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await vehiclesAPI.getAll();
        setVehicles(response.data?.data || response.data || []);
      } catch (error) {
        console.error('Error fetching vehicles:', error);
        setVehicles([]);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
  }, []);

  const categoryLabel = categorySlug
    ? categorySlug.charAt(0).toUpperCase() + categorySlug.slice(1)
    : 'Category';

  return (
    <>
      <PageHero
        title={`${categoryLabel} Vehicles`}
        subtitle={`Browse our collection of ${categoryLabel.toLowerCase()} vehicles`}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Vehicle Fleet', href: '/vehicle-fleet' },
          { label: categoryLabel },
        ]}
      />
      <FleetListing vehicles={vehicles} categoryFilter={categorySlug} />
    </>
  );
};

export default FleetCategory;

