import { Link } from 'react-router-dom';
import PageHero from '../../components/sections/PageHero';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const ChauffeurService = () => {
  const serviceDetails = {
    title: 'Chauffeur Service',
    icon: '👔',
    description: 'Professional chauffeur service for business meetings, events, and special occasions. Experienced drivers at your service.',
    image: '/src/assets/mock/service-chauffeur.jpg',
    features: [
      'Professional licensed drivers',
      'Punctual and reliable service',
      'Luxury vehicle options',
      '24/7 availability',
      'Corporate packages available',
      'Airport transfers included'
    ],
    details: [
      {
        title: 'Professional Chauffeur Service',
        content: 'Experience the convenience and luxury of having a professional chauffeur at your service. Our experienced drivers are trained to provide exceptional service, ensuring your comfort and safety throughout your journey. Whether you need transportation for business meetings, special events, or daily commutes, we have the perfect solution for you.'
      },
      {
        title: 'Why Choose Our Chauffeur Service?',
        content: 'Our chauffeurs are carefully selected and undergo rigorous training. They are professional, courteous, and knowledgeable about local routes and traffic patterns. We maintain a fleet of well-maintained luxury vehicles, ensuring you travel in comfort and style. Our service is available 24/7, so you can rely on us whenever you need transportation.'
      },
      {
        title: 'Service Options',
        content: 'We offer hourly, daily, and monthly chauffeur service packages. Our corporate packages are designed for businesses that require regular transportation services. We also provide event transportation, airport transfers, and custom routes based on your specific needs.'
      }
    ],
    pricing: 'Starting from LKR 3,000 per hour',
    contactInfo: 'Contact us for custom packages and corporate rates.'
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
                e.target.src = '/src/assets/placeholders/service-2.svg';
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

export default ChauffeurService;

