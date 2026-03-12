import { Link } from 'react-router-dom';
import PageHero from '../../components/sections/PageHero';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const CarRentals = () => {
  const serviceDetails = {
    title: 'Car Rentals',
    icon: '🚗',
    description: 'Flexible car rental options for daily, weekly, or monthly use. Choose from our wide range of well-maintained vehicles.',
    image: '/src/assets/mock/service-rental.jpg',
    features: [
      'Daily, weekly, monthly rates',
      'Wide vehicle selection',
      'Self-drive options',
      'Comprehensive insurance',
      '24/7 roadside assistance',
      'Flexible pickup/dropoff'
    ],
    details: [
      {
        title: 'Flexible Car Rental Solutions',
        content: 'Whether you need a car for a day, a week, or a month, we offer flexible rental options to suit your needs. Our fleet includes vehicles from economy to luxury categories, all well-maintained and regularly serviced. Choose from self-drive or chauffeur-driven options based on your preference and requirements.'
      },
      {
        title: 'Why Rent From Us?',
        content: 'We offer competitive rates with transparent pricing - no hidden fees. All our vehicles come with comprehensive insurance coverage and 24/7 roadside assistance. Our flexible pickup and dropoff locations make it convenient for you. We maintain our vehicles to the highest standards, ensuring reliability and safety for your journey.'
      },
      {
        title: 'Rental Options',
        content: 'Choose from daily rentals for short trips, weekly rentals for extended travel, or monthly rentals for long-term needs. We offer special discounts for longer rental periods. Our vehicle categories include economy cars, sedans, SUVs, luxury vehicles, and specialty vehicles. All rentals include GPS navigation, insurance, and roadside assistance.'
      }
    ],
    pricing: 'Starting from LKR 5,000 per day',
    contactInfo: 'Contact us for long-term rental discounts and special offers.'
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
                e.target.src = '/src/assets/placeholders/service-4.svg';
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

export default CarRentals;

