import { TrashIcon, MinusIcon, PlusIcon } from '@heroicons/react/24/outline';
import { useCart } from '../../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleIncrement = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleDecrement = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  return (
    <div className="flex gap-4 py-6 border-b border-gray-200">
      {/* Image */}
      <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-gray-900">{item.name}</h3>
          <p className="text-sm text-gray-500 mt-1">{item.category}</p>
        </div>

        {/* Quantity Controls */}
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={handleDecrement}
            className="p-1 hover:bg-gray-100 rounded"
            aria-label="Decrease quantity"
          >
            <MinusIcon className="w-4 h-4" />
          </button>
          <span className="px-3 py-1 bg-gray-100 rounded font-medium text-sm">
            {item.quantity}
          </span>
          <button
            onClick={handleIncrement}
            className="p-1 hover:bg-gray-100 rounded"
            aria-label="Increase quantity"
          >
            <PlusIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Price and Remove */}
      <div className="flex flex-col items-end justify-between">
        <button
          onClick={handleRemove}
          className="text-red-500 hover:text-red-700 transition-colors"
          aria-label={`Remove ${item.name} from cart`}
        >
          <TrashIcon className="w-5 h-5" />
        </button>

        <div className="text-right">
          <p className="font-bold text-gray-900">
            ${(item.price * item.quantity).toFixed(2)}
          </p>
          <p className="text-sm text-gray-500">
            ${item.price.toFixed(2)} each
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
