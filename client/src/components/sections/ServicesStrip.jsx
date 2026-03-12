import { Link } from 'react-router-dom';

const ServicesStrip = ({ services = [] }) => {
  const defaultServices = [
    {
      id: 1,
      title: 'Wedding Rentals',
      slug: 'wedding-rentals',
      image: '/assets/mock/service-wedding.jpg',
      category: 'Premium Experience',
      description: 'Make your special day unforgettable.',
      theme: 'light', // light bg like macOS card
    },
    {
      id: 2,
      title: 'Chauffeur Service',
      slug: 'chauffeur-service',
      image: '/assets/mock/service-chauffeur.jpg',
      category: 'Professional',
      description: 'First-class rides for every occasion.',
      theme: 'light',
    },
    {
      id: 3,
      title: 'Airport Transfers',
      slug: 'airport-service',
      image: '/assets/mock/service-airport.jpg',
      category: 'Reliability',
      description: 'Always on time, always comfortable.',
      theme: 'blue', // blue like the Compatibility card
    },
    {
      id: 4,
      title: 'Car Rentals',
      slug: 'car-rentals',
      image: '/assets/mock/service-rental.jpg',
      category: 'Flexibility',
      description: 'Daily, weekly or monthly — your choice.',
      theme: 'gradient', // gradient like Privacy card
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
    ? services.slice(0, 4).map((service, idx) => ({
        ...defaultServices[idx],
        ...service,
        title: service.title || service.name,
        slug: getServiceSlug(service.title || service.name),
        image: service.imageUrl || defaultServices[idx]?.image,
        description: service.description || defaultServices[idx]?.description,
      }))
    : defaultServices.map(service => ({
        ...service,
        slug: `/services/${service.slug}`,
      }));

  const themeStyles = {
    light: {
      card: 'bg-[#f5f5f7]',
      category: 'text-gray-500',
      title: 'text-gray-900',
      description: 'text-gray-600',
      plusBtn: 'bg-black/10 text-gray-700 hover:bg-black/20',
    },
    blue: {
      card: 'bg-[#b3d4f5]',
      category: 'text-blue-900/70',
      title: 'text-blue-950',
      description: 'text-blue-900/80',
      plusBtn: 'bg-blue-900/15 text-blue-950 hover:bg-blue-900/25',
    },
    gradient: {
      card: 'bg-gradient-to-br from-red-400 via-pink-500 to-purple-600',
      category: 'text-white/80',
      title: 'text-white',
      description: 'text-white/80',
      plusBtn: 'bg-white/20 text-white hover:bg-white/30',
    },
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header — Apple style */}
        <div className="mb-10">
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900"
            style={{ fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
          >
            Our Services.
          </h2>
        </div>

        {/* Tiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {displayServices.map((service, index) => {
            const theme = themeStyles[service.theme] || themeStyles.light;

            return (
              <Link
                key={service._id || service.id || index}
                to={service.slug}
                className={`
                  relative group rounded-3xl overflow-hidden
                  flex flex-col
                  aspect-[3/4]
                  transition-transform duration-300 ease-out
                  hover:scale-[1.02] hover:shadow-2xl
                  ${theme.card}
                `}
                style={{ textDecoration: 'none' }}
              >
                {/* Top Text */}
                <div className="p-6 z-10 flex-shrink-0">
                  <p
                    className={`text-sm font-semibold tracking-wide mb-1 ${theme.category}`}
                    style={{ fontFamily: "'SF Pro Text', -apple-system, sans-serif" }}
                  >
                    {service.category}
                  </p>
                  <h3
                    className={`text-2xl font-bold leading-tight ${theme.title}`}
                    style={{ fontFamily: "'SF Pro Display', -apple-system, sans-serif" }}
                  >
                    {service.title}
                  </h3>
                  {service.description && (
                    <p className={`text-sm mt-1 ${theme.description}`}>
                      {service.description}
                    </p>
                  )}
                </div>

                {/* Image — fills the bottom portion */}
                <div className="flex-1 relative overflow-hidden">
                  <img
                    src={service.imageUrl || service.image}
                    alt={service.title || service.name}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Plus button — bottom right, Apple style */}
                <div className="absolute bottom-4 right-4 z-20">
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

        {/* View All Link */}
        <div className="mt-8 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-1 text-blue-600 font-medium hover:underline text-base"
            style={{ fontFamily: "'SF Pro Text', -apple-system, sans-serif" }}
          >
            View all services
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesStrip;