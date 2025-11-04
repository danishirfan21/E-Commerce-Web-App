export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.example.com';
export const STRIPE_PUBLISHABLE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
export const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';

export const CART_STORAGE_KEY = 'ecommerce_cart';
export const API_TIMEOUT = 10000; // 10 seconds

export const PRODUCT_CATEGORIES = [
  'all',
  'electronics',
  'fashion',
  'home',
  'beauty',
  'sports',
  'books',
];

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'name', label: 'Name: A to Z' },
  { value: 'rating', label: 'Highest Rated' },
];

export const TOAST_DURATION = 3000;
