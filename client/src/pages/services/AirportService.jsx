import { Link } from 'react-router-dom';
import PageHero from '../../components/sections/PageHero';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const AirportService = () => {
  const serviceDetails = {
    title: 'Airport Dropoff & Pickup',
    icon: '✈️',
    description: 'Reliable airport transfer service. We ensure you reach your flight on time with comfortable and safe transportation.',
    image: '/src/assets/mock/service-airport.jpg',
    features: [
      'Flight monitoring included',
      'Meet & greet service',
      'Luggage assistance',
      '24/7 availability',
      'Fixed pricing (no surge)',
      'Multiple vehicle options'
    ],
    details: [
      {
        title: 'Reliable Airport Transfer Service',
        content: 'Never miss a flight again with our reliable airport transfer service. We monitor your flight status to ensure we arrive on time, whether your flight is early, on time, or delayed. Our professional drivers will meet you at the airport with a name board and assist with your luggage, making your travel experience seamless and stress-free.'
      },
      {
        title: 'Why Choose Our Airport Service?',
        content: 'We understand the importance of punctuality when it comes to airport transfers. Our service includes real-time flight tracking, so we adjust our pickup time based on your actual flight arrival. We offer fixed pricing with no hidden charges or surge pricing. Our vehicles are spacious and comfortable, perfect for travelers with luggage. We serve all major airports and operate 24/7.'
      },
      {
        title: 'Service Options',
        content: 'Choose from our range of vehicles including sedans, SUVs, and vans depending on your group size and luggage requirements. We offer one-way transfers, round trips, and multi-stop services. Our meet & greet service ensures a smooth experience, especially for international travelers.'
      }
    ],
    pricing: 'Starting from LKR 2,500 per trip',
    contactInfo: 'Book in advance for better rates and guaranteed availability.'
  };

  return (
    <>
      <PageHero
        title={serviceDetails.title}
        subtitle={serviceDetails.description}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: serviceDetails.title },
        ]}
      />
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Image */}
          {/* <div className="mb-12">
            <img
              src={serviceDetails.image}
              alt={serviceDetails.title}
              className="w-full h-96 object-cover rounded-lg shadow-lg"
              onError={(e) => {
                e.target.src = '/assets/placeholders/service-3.svg';
              }}
            />
          </div> */}

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Main Content */}
            <div className="lg:col-span-2">
              <div className="text-6xl mb-6 text-center lg:text-left">{serviceDetails.icon}</div>
              
              {serviceDetails.details.map((detail, index) => (
                <Card key={index} variant="default" className="mb-6 p-6">
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">{detail.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{detail.content}</p>
                </Card>
              ))}

              <Card variant="elevated" className="p-6 bg-primary/5">
                <h3 className="text-xl font-semibold mb-2 text-gray-900">Pricing</h3>
                <p className="text-lg text-gray-700 mb-4">{serviceDetails.pricing}</p>
                <p className="text-gray-600">{serviceDetails.contactInfo}</p>
              </Card>
            </div>

            {/* Right: Sidebar */}
            <div className="lg:col-span-1">
              <Card variant="elevated" className="p-6 sticky top-24">
                <h3 className="text-xl font-bold mb-4 text-gray-900">Features</h3>
                <ul className="space-y-3 mb-6">
                  {serviceDetails.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-primary mr-2 mt-1">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link to="/booking">
                  <Button variant="primary" size="lg" className="w-full mb-4">
                    Book Now
                  </Button>
                </Link>
                
                <Link to="/services">
                  <Button variant="outline" size="lg" className="w-full">
                    View All Services
                  </Button>
                </Link>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AirportService;

