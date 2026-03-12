import { useEffect, useState } from 'react';
import { servicesAPI, vehiclesAPI } from '../services/api';
import HomeHero from '../components/sections/HomeHero';
import ServicesStrip from '../components/sections/ServicesStrip';
import PromoBlock from '../components/sections/PromoBlock';
import FleetPreview from '../components/sections/FleetPreview';

const Home = () => {
  const [services, setServices] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesRes, vehiclesRes] = await Promise.all([
          servicesAPI.getAll(),
          vehiclesAPI.getAll(),
        ]);
        setServices(servicesRes.data?.data || servicesRes.data || []);
        setVehicles(vehiclesRes.data?.data || vehiclesRes.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
        // Set empty arrays on error to allow mock data fallback
        setServices([]);
        setVehicles([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <HomeHero />
      <ServicesStrip services={services} />
      <PromoBlock />
      <FleetPreview vehicles={vehicles} />
      
      {/* About Preview */}
      <section id="about" className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">About Us</h2>
              <div className="w-24 h-1 bg-primary mb-6"></div>
              <p className="text-lg text-gray-600 mb-4">
                We are a trusted car rental service provider with years of experience in the industry.
                Our mission is to provide reliable, affordable, and convenient car rental solutions
                to our customers.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                With a wide selection of vehicles and excellent customer service, we ensure that
                your journey is comfortable and memorable.
              </p>
            </div>
            <div className="bg-dark text-white p-8 rounded-lg">
              <h3 className="text-2xl font-semibold mb-6">Why Choose Us?</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-primary mr-3 text-xl">✓</span>
                  <span className="text-lg">24/7 Customer Support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 text-xl">✓</span>
                  <span className="text-lg">Competitive Pricing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 text-xl">✓</span>
                  <span className="text-lg">Well-Maintained Fleet</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 text-xl">✓</span>
                  <span className="text-lg">Easy Booking Process</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

