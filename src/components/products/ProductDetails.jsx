import { useState } from 'react';
import { StarIcon, ShoppingCartIcon, MinusIcon, PlusIcon } from '@heroicons/react/24/solid';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import Button from '../common/Button';

const ProductDetails = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = () => {
    addToCart(product, quantity);
    showToast(`${quantity} item(s) added to cart!`, 'success');
  };

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(prev => prev + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Image Section */}
      <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details Section */}
      <div className="space-y-6">
        {/* Category */}
        <p className="text-sm text-primary-600 font-medium uppercase tracking-wide">
          {product.category}
        </p>

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900">{product.name}</h1>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <StarIcon
                key={i}
                className={`w-5 h-5 ${
                  i < Math.floor(product.rating || 0)
                    ? 'text-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-gray-600">
            {product.rating} ({product.reviews} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-3">
          <span className="text-4xl font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <>
              <span className="text-xl text-gray-500 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
              <span className="text-xl font-semibold text-red-600">
                {product.discount}% OFF
              </span>
            </>
          )}
        </div>

        {/* Description */}
        <div className="border-t border-b border-gray-200 py-6">
          <p className="text-gray-700 leading-relaxed">{product.description}</p>
        </div>

        {/* Stock Status */}
        <div>
          {product.stock > 0 ? (
            <p className="text-green-600 font-medium">
              In Stock ({product.stock} available)
            </p>
          ) : (
            <p className="text-red-600 font-medium">Out of Stock</p>
          )}
        </div>

        {/* Quantity Selector */}
        <div className="flex items-center gap-4">
          <span className="font-medium text-gray-700">Quantity:</span>
          <div className="flex items-center border border-gray-300 rounded-lg">
            <button
              onClick={decrementQuantity}
              disabled={quantity <= 1}
              className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Decrease quantity"
            >
              <MinusIcon className="w-5 h-5" />
            </button>
            <span className="px-6 py-2 font-semibold">{quantity}</span>
            <button
              onClick={incrementQuantity}
              disabled={quantity >= product.stock}
              className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Increase quantity"
            >
              <PlusIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Add to Cart Button */}
        <Button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          icon={ShoppingCartIcon}
          size="large"
          fullWidth
        >
          Add to Cart
        </Button>

        {/* Additional Info */}
        <div className="bg-gray-50 rounded-lg p-6 space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Free Shipping</span>
            <span className="font-medium">On orders over $50</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Delivery Time</span>
            <span className="font-medium">3-5 business days</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Return Policy</span>
            <span className="font-medium">30-day return</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
