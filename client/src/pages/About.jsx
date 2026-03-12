import PageHero from '../components/sections/PageHero';

const About = () => {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle="Your trusted partner for premium car rental services"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About' },
        ]}
      />
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <section>
              <h2 className="text-3xl font-bold mb-4 text-gray-900">Our Story</h2>
              <div className="w-24 h-1 bg-primary mb-4"></div>
              <p className="text-lg text-gray-600 leading-relaxed">
                Ivory Rent a Car was founded with a simple mission: to make car rental accessible, affordable, and convenient
                for everyone. Since our inception, we have been committed to providing exceptional service and maintaining
                a fleet of well-maintained vehicles that meet the diverse needs of our customers.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4 text-gray-900">Our Mission</h2>
              <div className="w-24 h-1 bg-primary mb-4"></div>
              <p className="text-lg text-gray-600 leading-relaxed">
                We strive to be the most trusted car rental service provider by offering reliable vehicles, competitive
                pricing, and outstanding customer support. Our goal is to ensure that every customer has a smooth and
                enjoyable rental experience.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4 text-gray-900">Our Values</h2>
              <div className="w-24 h-1 bg-primary mb-4"></div>
              <ul className="space-y-4 text-lg text-gray-600">
                <li className="flex items-start">
                  <span className="text-primary mr-3 text-xl font-bold">✓</span>
                  <span><strong className="text-gray-900">Reliability:</strong> We maintain our vehicles to the highest standards to ensure your safety and comfort.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 text-xl font-bold">✓</span>
                  <span><strong className="text-gray-900">Transparency:</strong> No hidden fees, clear pricing, and honest communication.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 text-xl font-bold">✓</span>
                  <span><strong className="text-gray-900">Customer Focus:</strong> Your satisfaction is our top priority.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 text-xl font-bold">✓</span>
                  <span><strong className="text-gray-900">Innovation:</strong> We continuously improve our services and embrace new technologies.</span>
                </li>
              </ul>
            </section>

            <section className="bg-dark text-white p-8 rounded-lg">
              <h2 className="text-3xl font-bold mb-6">Why Choose Us?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
                  <p className="text-gray-300">Round-the-clock assistance whenever you need it.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Wide Selection</h3>
                  <p className="text-gray-300">From luxury to vintage, we have the perfect vehicle for you.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Competitive Prices</h3>
                  <p className="text-gray-300">Best rates in the market with no hidden charges.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Easy Booking</h3>
                  <p className="text-gray-300">Simple online booking process that takes minutes.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4 text-gray-900">Contact Information</h2>
              <div className="w-24 h-1 bg-primary mb-4"></div>
              <div className="space-y-3 text-lg text-gray-600">
                <p><strong className="text-gray-900">Email:</strong> info@ivoryrentacar.com</p>
                <p><strong className="text-gray-900">Phone:</strong> +1 (555) 123-4567</p>
                <p><strong className="text-gray-900">Address:</strong> 123 Main Street, City, State 12345</p>
                <p><strong className="text-gray-900">Business Hours:</strong> Monday - Sunday, 8:00 AM - 8:00 PM</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;

