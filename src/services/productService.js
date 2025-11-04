import { apiService } from './api';

// Mock data for development (remove in production)
const MOCK_PRODUCTS = [
  {
    id: 1,
    name: 'Wireless Headphones',
    description: 'Premium noise-cancelling headphones with superior sound quality and long battery life.',
    price: 199.99,
    originalPrice: 249.99,
    discount: 20,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    rating: 4.5,
    reviews: 128,
    stock: 15,
  },
  {
    id: 2,
    name: 'Smart Watch',
    description: 'Fitness tracking smartwatch with heart rate monitor and GPS.',
    price: 299.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    rating: 4.8,
    reviews: 256,
    stock: 8,
  },
  {
    id: 3,
    name: 'Laptop Backpack',
    description: 'Durable water-resistant backpack with padded laptop compartment.',
    price: 79.99,
    originalPrice: 99.99,
    discount: 20,
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    rating: 4.3,
    reviews: 89,
    stock: 25,
  },
  {
    id: 4,
    name: 'Running Shoes',
    description: 'Lightweight and comfortable running shoes with excellent cushioning.',
    price: 129.99,
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    rating: 4.6,
    reviews: 312,
    stock: 12,
  },
  {
    id: 5,
    name: 'Coffee Maker',
    description: 'Programmable coffee maker with thermal carafe and auto-brew feature.',
    price: 89.99,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500',
    rating: 4.4,
    reviews: 167,
    stock: 18,
  },
  {
    id: 6,
    name: 'Yoga Mat',
    description: 'Non-slip eco-friendly yoga mat with carrying strap.',
    price: 39.99,
    originalPrice: 49.99,
    discount: 20,
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
    rating: 4.7,
    reviews: 203,
    stock: 30,
  },
  {
    id: 7,
    name: 'Desk Lamp',
    description: 'LED desk lamp with adjustable brightness and USB charging port.',
    price: 49.99,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
    rating: 4.2,
    reviews: 145,
    stock: 22,
  },
  {
    id: 8,
    name: 'Bluetooth Speaker',
    description: 'Portable waterproof Bluetooth speaker with 360° sound.',
    price: 79.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
    rating: 4.6,
    reviews: 278,
    stock: 16,
  },
];

class ProductService {
  constructor() {
    this.useMockData = import.meta.env.VITE_USE_MOCK_DATA === 'true';
  }

  async getAll(params = {}) {
    try {
      if (this.useMockData) {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));
        return MOCK_PRODUCTS;
      }

      const data = await apiService.get('/products', params);
      return data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  }

  async getById(id) {
    try {
      if (this.useMockData) {
        await new Promise(resolve => setTimeout(resolve, 300));
        const product = MOCK_PRODUCTS.find(p => p.id === parseInt(id));
        if (!product) {
          throw new Error('Product not found');
        }
        return product;
      }

      const data = await apiService.get(`/products/${id}`);
      return data;
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      throw error;
    }
  }

  async getByCategory(category) {
    try {
      if (this.useMockData) {
        await new Promise(resolve => setTimeout(resolve, 400));
        return MOCK_PRODUCTS.filter(p => p.category === category);
      }

      const data = await apiService.get(`/products/category/${category}`);
      return data;
    } catch (error) {
      console.error(`Error fetching products for category ${category}:`, error);
      throw error;
    }
  }

  async search(query) {
    try {
      if (this.useMockData) {
        await new Promise(resolve => setTimeout(resolve, 300));
        return MOCK_PRODUCTS.filter(p =>
          p.name.toLowerCase().includes(query.toLowerCase())
        );
      }

      const data = await apiService.get('/products/search', { q: query });
      return data;
    } catch (error) {
      console.error(`Error searching products with query "${query}":`, error);
      throw error;
    }
  }
}

export const productService = new ProductService();
