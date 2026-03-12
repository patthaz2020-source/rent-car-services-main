import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import Card from '../ui/Card';

const HomeHero = () => {
  const features = [
    {
      icon: '🕐',
      title: '24/7 Availability',
      description: 'Round the clock service',
    },
    {
      icon: '📍',
      title: 'GPS',
      description: 'Navigation included',
    },
    {
      icon: '✈️',
      title: 'Airport Pickup',
      description: 'Convenient service',
    },
    {
      icon: '🚗',
      title: 'View Fleet',
      description: 'Browse our vehicles',
    },
  ];

  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Left: Text Content */}
          <div className="lg:col-span-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              WELCOME TO<br />
              <span className="text-primary">IVORY RENT A CAR</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Experience premium car rental services with our wide selection of luxury, offroad, and vintage vehicles. 
              We provide exceptional service and competitive rates to make your journey memorable.
            </p>
            <Link to="/vehicle-fleet">
              <Button variant="primary" size="lg">
                Explore Our Fleet
              </Button>
            </Link>
          </div>

          {/* Center: Car Image */}
          <div className="lg:col-span-1 flex justify-center">
            <div className="relative w-full max-w-md">
              <img
                src="/assets/mock/fleet-1.jpg"
                alt="Premium Car"
                className="w-full h-auto rounded-lg shadow-2xl"
                onError={(e) => {
                  e.target.src = '/assets/placeholders/vehicle-1.svg';
                }}
              />
            </div>
          </div>

          {/* Right: Feature Cards */}
          <div className="lg:col-span-1 space-y-4">
            {features.map((feature, index) => (
              <Card key={index} variant="default" className="p-4 hover:shadow-lg transition-shadow">
                <div className="flex items-start">
                  <div className="text-4xl mr-4">{feature.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      {feature.description}
                    </p>
                    <Link to="/vehicle-fleet">
                      <Button variant="primary" size="sm">
                        Learn More
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;

