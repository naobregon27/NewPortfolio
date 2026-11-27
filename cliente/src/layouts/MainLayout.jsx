import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const MainLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen bg-dark-900 text-white">
      <div className="relative z-20">
        <Navbar />
        
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
        
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout; 