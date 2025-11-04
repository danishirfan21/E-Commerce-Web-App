const Skeleton = ({ className = '', variant = 'rectangular' }) => {
  const variantClasses = {
    rectangular: 'rounded-lg',
    circular: 'rounded-full',
    text: 'rounded h-4',
  };

  return (
    <div
      className={`bg-gray-200 animate-skeleton ${variantClasses[variant]} ${className}`}
      aria-label="Loading content"
    />
  );
};

export default Skeleton;
