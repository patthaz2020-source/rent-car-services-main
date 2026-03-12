import { Link } from 'react-router-dom';

const PageHero = ({ 
  title, 
  subtitle = '', 
  breadcrumbs = [], 
  backgroundImage = '/assets/mock/contactus.jpg' 
}) => {
  return (
    <div 
      className={`relative h-64 md:h-80 lg:h-96 ${backgroundImage ? 'bg-cover bg-center bg-no-repeat' : 'bg-dark'}`}
      style={backgroundImage ? {
        backgroundImage: `url(${backgroundImage})`,
      } : {}}
    >
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
      
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Breadcrumbs */}
          {breadcrumbs.length > 0 && (
            <nav className="mb-4 text-sm">
              <ol className="flex items-center space-x-2">
                {breadcrumbs.map((crumb, index) => (
                  <li key={index} className="flex items-center">
                    {index > 0 && <span className="mx-2">/</span>}
                    {crumb.href ? (
                      <Link to={crumb.href} className="hover:text-primary-light">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className={index === breadcrumbs.length - 1 ? 'text-primary-light' : ''}>
                        {crumb.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          
          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            {title}
          </h1>
          
          {/* Subtitle */}
          {subtitle && (
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl">
              {subtitle}
            </p>
          )}
          
          {/* Accent line */}
          <div className="mt-6 w-24 h-1 bg-primary"></div>
        </div>
      </div>
    </div>
  );
};

export default PageHero;

