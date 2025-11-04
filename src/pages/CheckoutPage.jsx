import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Elements } from '@stripe/react-stripe-js';
import { stripeService } from '../services/stripeService';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import CheckoutForm from '../components/cart/CheckoutForm';
import Loader from '../components/common/Loader';
import SEO from '../components/common/SEO';

// Mock checkout form for development
const MockCheckoutForm = () => {
  const navigate = useNavigate();
  const { cartTotal, clearCart } = useCart();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleMockCheckout = async () => {
    setLoading(true);
    
    // Simulate payment processing
    setTimeout(() => {
      showToast('Mock payment successful! 🎉', 'success');
      clearCart();
      navigate('/');
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Mock Checkout (Demo Mode)</h2>
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <p className="text-blue-800 text-sm">
          <strong>Demo Mode:</strong> This is a mock checkout for development purposes. 
          No real payment will be processed.
        </p>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="customer@example.com"
            defaultValue="demo@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Card Information
          </label>
          <div className="bg-gray-50 border border-gray-300 rounded-md p-3">
            <p className="text-sm text-gray-600">Mock Card: 4242 4242 4242 4242</p>
            <p className="text-sm text-gray-600">Exp: 12/25 • CVC: 123</p>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Billing Address
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
            placeholder="Address line 1"
            defaultValue="123 Demo Street"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="City"
              defaultValue="Demo City"
            />
            <input
              type="text"
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="ZIP"
              defaultValue="12345"
            />
          </div>
        </div>
      </div>

      <div className="border-t pt-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-semibold">Total:</span>
          <span className="text-lg font-bold text-blue-600">
            ${cartTotal.toFixed(2)}
          </span>
        </div>

        <button
          onClick={handleMockCheckout}
          disabled={loading}
          className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-colors ${
            loading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </div>
          ) : (
            'Complete Mock Payment'
          )}
        </button>
      </div>
    </div>
  );
};

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, cartTotal } = useCart();
  const [clientSecret, setClientSecret] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Redirect if cart is empty
    if (items.length === 0) {
      navigate('/cart');
      return;
    }

    // Create payment intent (mock for development)
    const initializePayment = async () => {
      try {
        setLoading(true);
        setError(null);

        // For development, create a mock checkout experience
        const useMockData = import.meta.env.VITE_USE_MOCK_DATA === 'true';
        
        if (useMockData) {
          // Simulate a successful setup
          setClientSecret('mock_client_secret_for_demo');
        } else {
          // Check if Stripe key is configured
          const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
          if (!stripeKey || stripeKey === 'pk_test_your_key_here') {
            throw new Error('Stripe publishable key not configured. Please set VITE_STRIPE_PUBLISHABLE_KEY in your .env file.');
          }

          // Mock client secret for development
          // In production, this should come from your backend
          const mockClientSecret = 'pi_test_' + Math.random().toString(36).substring(7);
          setClientSecret(mockClientSecret);
        }

        // Uncomment for real Stripe integration:
        // const response = await stripeService.createPaymentIntent(
        //   cartTotal,
        //   'usd',
        //   {
        //     items: items.map(item => ({
        //       id: item.id,
        //       quantity: item.quantity,
        //     })),
        //   }
        // );
        // setClientSecret(response.clientSecret);
      } catch (error) {
        console.error('Error initializing payment:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    initializePayment();
  }, [items, cartTotal, navigate]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center min-h-screen">
        <Loader size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <>
        <SEO title="Checkout Error" description="Checkout configuration error" />
        <div className="container mx-auto px-4 py-8 max-w-2xl">
          <h1 className="text-3xl font-bold mb-8">Checkout</h1>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Configuration Error</h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>{error}</p>
                  <p className="mt-2">This is a development environment. In production, you would need:</p>
                  <ul className="list-disc list-inside mt-1">
                    <li>A valid Stripe publishable key</li>
                    <li>A backend API to handle payment processing</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <button
              onClick={() => navigate('/cart')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Back to Cart
            </button>
          </div>
        </div>
      </>
    );
  }

  const appearance = {
    theme: 'stripe',
    variables: {
      colorPrimary: '#0284c7',
      colorBackground: '#ffffff',
      colorText: '#1f2937',
      colorDanger: '#ef4444',
      fontFamily: 'Inter, system-ui, sans-serif',
      borderRadius: '8px',
    },
  };

  const options = {
    clientSecret,
    appearance,
  };

  return (
    <>
      <SEO title="Checkout" description="Complete your purchase" />
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        {clientSecret && (
          <>
            {import.meta.env.VITE_USE_MOCK_DATA === 'true' ? (
              <MockCheckoutForm />
            ) : (
              <Elements stripe={stripeService.getStripeInstance()} options={options}>
                <CheckoutForm />
              </Elements>
            )}
          </>
        )}
      </div>
    </>
  );
};

export default CheckoutPage;
