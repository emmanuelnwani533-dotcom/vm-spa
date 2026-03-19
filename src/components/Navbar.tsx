import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Promo Banner */}
      <AnimatePresence>
        {showBanner && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-brand-gold text-brand-green-dark text-center py-2 px-4 text-sm font-medium relative z-50 flex justify-center items-center"
          >
            <span>✨ Special Offer: Get 10% off your first booking today! ✨</span>
            <button 
              onClick={() => setShowBanner(false)}
              className="absolute right-4 text-brand-green-dark hover:text-brand-green transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <nav
        className={`fixed w-full z-40 transition-all duration-300 ${showBanner ? 'top-9' : 'top-0'} ${
          isScrolled ? 'bg-brand-green text-brand-beige shadow-md py-4' : 'bg-transparent text-brand-beige py-6'
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-serif font-bold tracking-wider">
            VM <span className="text-brand-gold">MOBILE MASSAGE</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-sm font-medium hover:text-brand-gold transition-colors uppercase tracking-widest"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/booking"
              className="bg-brand-gold text-brand-green-dark px-6 py-2 rounded-full font-semibold hover:bg-brand-gold-light transition-colors"
            >
              BOOK NOW
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-brand-beige hover:text-brand-gold focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-green border-t border-brand-green-light"
          >
            <div className="px-4 pt-2 pb-6 space-y-2 shadow-xl">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block px-3 py-3 text-base font-medium text-brand-beige hover:text-brand-gold hover:bg-brand-green-light rounded-md uppercase tracking-widest"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/booking"
                className="block w-full text-center mt-4 bg-brand-gold text-brand-green-dark px-6 py-3 rounded-full font-semibold hover:bg-brand-gold-light transition-colors"
              >
                BOOK NOW
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
    </>
  );
}
