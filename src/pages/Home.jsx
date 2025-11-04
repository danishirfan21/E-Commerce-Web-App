import { Link } from 'react-router-dom';
import { ShoppingBagIcon, TruckIcon, ShieldCheckIcon, CreditCardIcon } from '@heroicons/react/24/outline';
import SEO from '../components/common/SEO';

const Home = () => {
  const features = [
    {
      icon: ShoppingBagIcon,
      title: 'Quality Products',
      description: 'Carefully curated selection of premium products',
    },
    {
      icon: TruckIcon,
      title: 'Fast Shipping',
      description: 'Free shipping on orders over $50',
    },
    {
      icon: ShieldCheckIcon,
      title: 'Secure Shopping',
      description: 'Your data is protected with SSL encryption',
    },
    {
      icon: CreditCardIcon,
      title: 'Easy Payments',
      description: 'Multiple payment methods accepted',
    },
  ];

  return (
    <>
      <SEO
        title="Home"
        description="Discover amazing products at unbeatable prices. Shop electronics, fashion, home goods and more."
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            Welcome to ShopHub
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100">
            Your one-stop shop for quality products
          </p>
          <Link
            to="/products"
            className="inline-block bg-white text-primary-600 font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors text-lg"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow"
              >
                <feature.icon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Shopping?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Browse our collection of amazing products
          </p>
          <Link
            to="/products"
            className="inline-block bg-primary-600 text-white font-bold px-8 py-4 rounded-lg hover:bg-primary-700 transition-colors"
          >
            View All Products
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;
