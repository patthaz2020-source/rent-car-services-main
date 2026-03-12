import { useEffect, useState } from 'react';
import PageHero from '../components/sections/PageHero';
import FleetListing from '../components/fleet/FleetListing';
import { vehiclesAPI } from '../services/api';

const Fleet = () => {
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

  return (
    <>
      <PageHero
        title="Vehicle Fleet"
        subtitle="Explore our extensive collection of premium vehicles"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Vehicle Fleet' },
        ]}
        backgroundImage="/assets/mock/fleet.jpg"
      />
      <FleetListing vehicles={vehicles} />
    </>
  );
};

export default Fleet;

