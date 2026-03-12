const Badge = ({ children, variant = 'default', className = '', ...props }) => {
  const baseStyles = 'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium';
  
  const variants = {
    default: 'bg-gray-100 text-gray-800',
    luxury: 'bg-purple-100 text-purple-800',
    offroad: 'bg-green-100 text-green-800',
    vintage: 'bg-amber-100 text-amber-800',
    primary: 'bg-[#6A004F] text-white',
  };
  
  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </span>
  );
};

export default Badge;

