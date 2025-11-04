import ProductList from '../components/products/ProductList';
import SEO from '../components/common/SEO';

const ProductsPage = () => {
  return (
    <>
      <SEO
        title="Products"
        description="Browse our wide selection of quality products. Find electronics, fashion, home goods and more."
      />
      <ProductList />
    </>
  );
};

export default ProductsPage;
