import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Button from '../common/Button';

const CartSummary = () => {
  const navigate = useNavigate();
  const { cartTotal, cartCount } = useCart();

  const shipping = cartTotal > 50 ? 0 : 5.99;
  const tax = cartTotal * 0.08; // 8% tax
  const total = cartTotal + shipping + tax;

  const handleCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className="bg-gray-50 rounded-lg p-6 sticky top-4">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

      <div className="space-y-3">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal ({cartCount} items)</span>
          <span>${cartTotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          <span>
            {shipping === 0 ? (
              <span className="text-green-600 font-medium">FREE</span>
            ) : (
              `$${shipping.toFixed(2)}`
            )}
          </span>
        </div>

        <div className="flex justify-between text-gray-600">
          <span>Tax (8%)</span>
          <span>${tax.toFixed(2)}</span>
        </div>

        {cartTotal < 50 && cartTotal > 0 && (
          <div className="text-sm text-primary-600 bg-primary-50 p-3 rounded">
            Add ${(50 - cartTotal).toFixed(2)} more for free shipping!
          </div>
        )}

        <div className="border-t border-gray-300 pt-3 mt-3">
          <div className="flex justify-between text-lg font-bold text-gray-900">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <Button
        onClick={handleCheckout}
        disabled={cartCount === 0}
        size="large"
        fullWidth
        className="mt-6"
      >
        Proceed to Checkout
      </Button>

      <div className="mt-4 text-center">
        <button
          onClick={() => navigate('/products')}
          className="text-primary-600 hover:underline text-sm"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default CartSummary;
