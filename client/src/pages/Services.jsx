import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/sections/PageHero';
import { servicesAPI } from '../services/api';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await servicesAPI.getAll();
        setServices(response.data?.data || response.data || []);
      } catch (error) {
        console.error('Error fetching services:', error);
        setServices([]);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const defaultServices = [
    {
      id: 1,
      title: 'Wedding Rentals',
      slug: 'wedding-rentals',
      category: 'Premium Experience',
      description: 'Make your special day unforgettable with our premium wedding car collection. Elegant vehicles for your perfect wedding.',
      image: '/assets/mock/service-wedding.jpg',
      theme: 'light',
    },
    {
      id: 2,
      title: 'Chauffeur Service',
      slug: 'chauffeur-service',
      category: 'Professional',
      description: 'Expert chauffeurs for business meetings, events, and special occasions.',
      image: '/assets/mock/service-chauffeur.jpg',
      theme: 'magenta',
    },
    {
      id: 3,
      title: 'Airport Transfers',
      slug: 'airport-service',
      category: 'Reliability',
      description: 'Always on time, always comfortable. Seamless airport pickup and drop-off.',
      image: '/assets/mock/service-airport.jpg',
      theme: 'purple',
    },
    {
      id: 4,
      title: 'Car Rentals',
      slug: 'car-rentals',
      category: 'Flexibility',
      description: 'Daily, weekly, or monthly options from a wide range of well-maintained vehicles.',
      image: '/assets/mock/service-rental.jpg',
      theme: 'gradient',
    },
  ];

  const getServiceSlug = (title) => {
    const titleLower = title?.toLowerCase() || '';
    if (titleLower.includes('wedding')) return '/services/wedding-rentals';
    if (titleLower.includes('chauffeur')) return '/services/chauffeur-service';
    if (titleLower.includes('airport')) return '/services/airport-service';
    if (titleLower.includes('car rental') || titleLower.includes('rental')) return '/services/car-rentals';
    return '/services';
  };

  const displayServices = services.length > 0
    ? services.map((service, idx) => ({
        ...defaultServices[idx % defaultServices.length],
        ...service,
        title: service.title || service.name,
        slug: getServiceSlug(service.title || service.name),
        description: service.description || defaultServices[idx % defaultServices.length]?.description,
        image: service.imageUrl || defaultServices[idx % defaultServices.length]?.image,
      }))
    : defaultServices.map(service => ({
        ...service,
        slug: `/services/${service.slug}`,
      }));

  const themeStyles = {
    light: {
      card: 'bg-[#f5f5f7]',
      category: 'text-fuchsia-600',
      title: 'text-gray-900',
      description: 'text-gray-500',
      plusBtn: 'bg-fuchsia-100 text-fuchsia-700 hover:bg-fuchsia-200',
      learnMore: 'text-fuchsia-600 hover:text-fuchsia-800',
    },
    magenta: {
      card: 'bg-gradient-to-br from-fuchsia-500 to-pink-600',
      category: 'text-white/75',
      title: 'text-white',
      description: 'text-white/80',
      plusBtn: 'bg-white/20 text-white hover:bg-white/35',
      learnMore: 'text-white hover:text-white/80',
    },
    purple: {
      card: 'bg-gradient-to-br from-violet-600 to-purple-700',
      category: 'text-white/75',
      title: 'text-white',
      description: 'text-white/80',
      plusBtn: 'bg-white/20 text-white hover:bg-white/35',
      learnMore: 'text-white hover:text-white/80',
    },
    gradient: {
      card: 'bg-gradient-to-br from-purple-900 via-fuchsia-800 to-pink-700',
      category: 'text-white/75',
      title: 'text-white',
      description: 'text-white/80',
      plusBtn: 'bg-white/20 text-white hover:bg-white/35',
      learnMore: 'text-white hover:text-white/80',
    },
  };

  const skeletonCards = Array.from({ length: 4 });

  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="Comprehensive car rental services tailored to your needs"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services' },
        ]}
      />

      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section header */}
          <div className="mb-12">
            <p
              className="text-xs font-semibold tracking-widest uppercase text-fuchsia-600 mb-2"
              style={{ fontFamily: "'SF Pro Text', -apple-system, sans-serif" }}
            >
              What We Offer
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900"
              style={{ fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
            >
              Every ride, perfected.
            </h2>
          </div>

          {/* Tiles Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {skeletonCards.map((_, i) => (
                <div
                  key={i}
                  className="rounded-3xl bg-gray-100 animate-pulse"
                  style={{ aspectRatio: '3/4' }}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {displayServices.map((service, index) => {
                const theme = themeStyles[service.theme] || themeStyles.light;

                return (
                  <Link
                    key={service._id || service.id || index}
                    to={service.slug}
                    className={`
                      relative group rounded-3xl overflow-hidden flex flex-col
                      transition-all duration-300 ease-out
                      hover:scale-[1.02] hover:shadow-2xl
                      ${theme.card}
                    `}
                    style={{ aspectRatio: '3/4', textDecoration: 'none' }}
                  >
                    {/* Top Text */}
                    <div className="p-6 z-10 flex-shrink-0">
                      <p
                        className={`text-xs font-semibold tracking-widest uppercase mb-2 ${theme.category}`}
                        style={{ fontFamily: "'SF Pro Text', -apple-system, sans-serif" }}
                      >
                        {service.category}
                      </p>
                      <h3
                        className={`text-2xl font-bold leading-tight mb-1 ${theme.title}`}
                        style={{ fontFamily: "'SF Pro Display', -apple-system, sans-serif" }}
                      >
                        {service.title}
                      </h3>
                      <p className={`text-sm leading-snug ${theme.description}`}>
                        {service.description}
                      </p>
                    </div>

                    {/* Image */}
                    <div className="flex-1 relative overflow-hidden">
                      <img
                        src={service.imageUrl || service.image}
                        alt={service.title}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Bottom row: Learn More + Plus */}
                    <div className="absolute bottom-4 left-5 right-4 z-20 flex items-center justify-between">
                      <span
                        className={`text-sm font-semibold underline underline-offset-2 transition-colors ${theme.learnMore}`}
                        style={{ fontFamily: "'SF Pro Text', -apple-system, sans-serif" }}
                      >
                        Learn more
                      </span>
                      <div
                        className={`
                          w-8 h-8 rounded-full flex items-center justify-center
                          text-lg font-light leading-none
                          transition-colors duration-200
                          ${theme.plusBtn}
                        `}
                      >
                        +
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Services;