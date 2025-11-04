import Header from './Header';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1" id="main-content" tabIndex="-1">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
