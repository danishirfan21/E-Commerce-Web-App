import { loadStripe } from '@stripe/stripe-js';
import { apiService } from './api';

// Only load Stripe if we have a valid publishable key
const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const stripePromise = stripeKey && stripeKey !== 'pk_test_your_key_here' 
  ? loadStripe(stripeKey) 
  : Promise.resolve(null);

class StripeService {
  async getStripeInstance() {
    return await stripePromise;
  }

  async createPaymentIntent(amount, currency = 'usd', metadata = {}) {
    try {
      const response = await apiService.post('/payments/create-intent', {
        amount: Math.round(amount * 100), // Convert to cents
        currency,
        metadata,
      });

      return response;
    } catch (error) {
      console.error('Error creating payment intent:', error);
      throw error;
    }
  }

  async createCheckoutSession(items, successUrl, cancelUrl) {
    try {
      const response = await apiService.post('/payments/create-checkout-session', {
        items,
        success_url: successUrl,
        cancel_url: cancelUrl,
      });

      return response;
    } catch (error) {
      console.error('Error creating checkout session:', error);
      throw error;
    }
  }

  async confirmPayment(stripe, elements, clientSecret) {
    try {
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/order-confirmation`,
        },
        redirect: 'if_required',
      });

      if (error) {
        throw new Error(error.message);
      }

      return paymentIntent;
    } catch (error) {
      console.error('Error confirming payment:', error);
      throw error;
    }
  }
}

export const stripeService = new StripeService();
