import { Link, useLocation } from 'react-router-dom';

const CategorySidebar = ({ activeCategory = '' }) => {
  const location = useLocation();
  const categories = [
    { slug: 'luxury', label: 'Luxury' },
    { slug: 'offroad', label: 'Offroad' },
    { slug: 'vintage', label: 'Vintage' },
  ];

  const isActive = (slug) => {
    if (activeCategory) {
      return activeCategory.toLowerCase() === slug.toLowerCase();
    }
    return location.pathname.includes(`/fleet/${slug}`);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
      <h3 className="text-xl font-bold mb-4 text-gray-900">Categories</h3>
      <ul className="space-y-2 mb-6">
        {categories.map((category) => (
          <li key={category.slug}>
            <Link
              to={`/fleet/${category.slug}`}
              className={`block px-4 py-2 rounded-lg transition-colors ${
                isActive(category.slug)
                  ? 'bg-primary text-white font-semibold'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategorySidebar;

