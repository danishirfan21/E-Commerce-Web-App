import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const ProductSearch = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="relative">
      <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search products..."
        className="input-field pl-12"
        aria-label="Search products"
      />
    </div>
  );
};

export default ProductSearch;
