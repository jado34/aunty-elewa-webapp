import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import MenuPage from './pages/MenuPage';
import LandingPage from './pages/LandingPage';
import CartModal from './components/CartModal';
import Footer from './components/Footer';
import PlateVisualizer from './components/PlateVisualizer';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('landing');

  const navigateToMenu = () => {
    setCurrentPage('menu');
    window.scrollTo(0, 0);
  };

  const navigateToHome = () => {
    setCurrentPage('landing');
    window.scrollTo(0, 0);
  };

  const pageVariants = {
    initial: { opacity: 0, y: 15, scale: 0.98 },
    in: { opacity: 1, y: 0, scale: 1 },
    out: { opacity: 0, y: -15, scale: 1.02 }
  };

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.4
  };

  return (
    <ToastProvider>
      <CartProvider>
        <Header toggleCart={() => setIsCartOpen(!isCartOpen)} onLogoClick={navigateToHome} />
        <main style={{ overflow: 'hidden' }}>
          <AnimatePresence mode="wait">
            {currentPage === 'landing' && (
              <motion.div
                key="landing"
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
              >
                <LandingPage onOrderClick={navigateToMenu} />
              </motion.div>
            )}
            {currentPage === 'menu' && (
              <motion.div
                key="menu"
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
              >
                <MenuPage />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
        <Footer />
        <PlateVisualizer onOpenCart={() => setIsCartOpen(true)} />
        <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      </CartProvider>
    </ToastProvider>
  );
}

export default App;
