import { Link } from 'react-router-dom';
import Button from '../ui/Button';

const PromoBlock = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left: Large Image */}
          <div className="order-2 lg:order-1">
            <img
              src="/assets/mock/fleet1.jpg"
              alt="Vintage Car for Events"
              className="w-full h-auto rounded-lg shadow-xl"
            />
          </div>

          {/* Right: Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Vintage & Events
            </h2>
            <div className="w-24 h-1 bg-primary mb-6"></div>
            <p className="text-lg text-gray-600 mb-8">
              Make your special occasions unforgettable with our premium vintage car collection. 
              Perfect for weddings, corporate events, and celebrations. Our classic vehicles add 
              elegance and style to any event.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Each vehicle is meticulously maintained and comes with professional chauffeur service 
              options. Contact us to discuss your event requirements.
            </p>
            <Link to="/fleet/vintage">
              <Button variant="primary" size="lg">
                View Vintage Collection
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBlock;

