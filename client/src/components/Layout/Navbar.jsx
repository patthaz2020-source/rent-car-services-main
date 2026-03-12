import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import CurrencySelector from './CurrencySelector';

const Navbar = () => {

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Brand */}
          <Link to="/" className="text-2xl md:text-3xl font-bold text-primary">
            IVORY RENT A CAR
          </Link>
          
          {/* Navigation Links */}
          <div className="hidden lg:flex items-center space-x-6">
            <Link
              to="/"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to="/vehicle-fleet"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              Vehicle Fleet
            </Link>
            <Link
              to="/services"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              Services
            </Link>
            <Link
              to="/about"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-gray-700 hover:text-primary transition-colors font-medium"
            >
              Contact
            </Link>
          </div>

          {/* Right side: Currency + Phone + CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <CurrencySelector />
            <span className="text-gray-700 font-medium flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +1 (555) 123-4567
            </span>
            <Link to="/booking">
              <Button variant="primary" size="md">
                Booking Request
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Link to="/booking">
              <Button variant="primary" size="sm">
                Book
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
