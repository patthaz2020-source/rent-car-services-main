import { Link } from 'react-router-dom';
import PageHero from '../../components/sections/PageHero';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const WeddingRentals = () => {
  const serviceDetails = {
    title: 'Wedding Rentals',
    icon: '💐',
    description: 'Make your special day unforgettable with our premium wedding car collection. Elegant vehicles for your perfect wedding.',
    image: '/src/assets/mock/service-wedding.jpg',
    features: [
      'Premium luxury vehicles',
      'Professional chauffeur service',
      'Decorated vehicles available',
      'Flexible rental periods',
      '24/7 customer support',
      'Photography-friendly arrangements'
    ],
    details: [
      {
        title: 'Why Choose Our Wedding Rentals?',
        content: 'Your wedding day is one of the most important days of your life. We understand the significance of making it perfect. Our wedding rental service offers elegant, well-maintained vehicles that will add sophistication and style to your special day. From classic vintage cars to modern luxury vehicles, we have options to match your wedding theme and personal preferences.'
      },
      {
        title: 'Our Wedding Fleet',
        content: 'Choose from our curated collection of premium vehicles including luxury sedans, classic vintage cars, and elegant SUVs. Each vehicle is meticulously maintained and cleaned to ensure it looks perfect for your wedding day. We also offer decoration services to match your wedding colors and theme.'
      },
      {
        title: 'Service Includes',
        content: 'Our wedding rental service includes a professional chauffeur, vehicle decoration (optional), insurance coverage, and flexible pickup/dropoff times. We work closely with you to ensure everything runs smoothly on your special day.'
      }
    ],
    pricing: 'Starting from LKR 15,000 per day',
    contactInfo: 'Contact us for custom wedding packages and special arrangements.'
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
                e.target.src = '/src/assets/placeholders/service-1.svg';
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

export default WeddingRentals;

