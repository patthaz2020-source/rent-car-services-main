const Card = ({ children, className = '', variant = 'default', ...props }) => {
  const baseStyles = 'rounded-lg';
  
  const variants = {
    default: 'bg-white shadow-md',
    elevated: 'bg-white shadow-xl',
  };
  
  return (
    <div className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </div>
  );
};

export default Card;

