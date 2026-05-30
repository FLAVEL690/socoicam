import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin, ShoppingCart } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import logo from '../../image/logo_socoiam.png';

interface HeaderProps {
  cartLength: number;
  onOpenDrawer: () => void;
}

export default function Header({ cartLength, onOpenDrawer }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Handle scroll to add background glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: "L'Entreprise", path: '/about' },
    { name: 'Catalogue B2B', path: '/catalogue' },
    { name: 'Services & Logistique', path: '/services' },
    { name: "Réseau d'Agences", path: '/locations' },
    { name: 'Contact & Devis', path: '/contact' },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg py-1 border-b border-gray-100' 
        : 'bg-white py-3'
    }`}>
      {/* Top Bar */}
      <div className="bg-[#0b3a1a] text-white py-2 text-[11px] hidden md:block border-b border-[#ffffff10] font-medium tracking-wide">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-gray-200 hover:text-white transition-colors cursor-pointer">
              <Phone className="w-3.5 h-3.5 mr-2 text-[#d32f2f]" />
              +237 677 89 79 38 / +237 693 70 60 96
            </span>
            <span className="flex items-center text-gray-200 hover:text-white transition-colors cursor-pointer">
              <Mail className="w-3.5 h-3.5 mr-2 text-[#d32f2f]" />
              socoicam@gmail.com
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="flex items-center text-gray-200 font-semibold">
              <MapPin className="w-3.5 h-3.5 mr-2 text-[#d32f2f]" />
              Siège Social: SAFCA, B.P: 2592, Yaoundé
            </span>
            <span className="text-[10px] bg-[#d32f2f] text-white px-2 py-0.5 rounded font-black tracking-wider uppercase">
              B2B & Industrie
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src={logo}
                alt="SOCOICAM Sarl Logo"
                className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-7">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-bold text-xs uppercase tracking-wider transition-all duration-200 relative py-2 ${
                    isActive 
                      ? 'text-[#0b3a1a] font-extrabold' 
                      : 'text-gray-600 hover:text-[#0b3a1a]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span 
                      layoutId="activeNavLine" 
                      className="absolute bottom-0 left-0 w-full h-[3px] bg-[#d32f2f] rounded-full"
                    />
                  )}
                </Link>
              );
            })}

            {/* Cart Trigger Button */}
            <button
              onClick={onOpenDrawer}
              className="relative bg-[#0b3a1a] hover:bg-[#d32f2f] text-white px-5 py-3 rounded-lg text-xs font-black shadow-md hover:shadow-lg transition-all duration-300 uppercase tracking-widest flex items-center gap-2.5 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Panier Devis</span>
              {cartLength > 0 && (
                <motion.span 
                  initial={{ scale: 0.6 }}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
                  className="bg-[#d32f2f] text-white rounded-full w-5 h-5 flex items-center justify-center font-black text-[10px] absolute -top-2.5 -right-2 border-2 border-white shadow"
                >
                  {cartLength}
                </motion.span>
              )}
            </button>
          </nav>

          {/* Mobile menu button / Mobile Cart Trigger */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={onOpenDrawer}
              className="relative p-2.5 text-[#0b3a1a] hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartLength > 0 && (
                <span className="bg-[#d32f2f] text-white rounded-full w-5 h-5 flex items-center justify-center font-black text-[9px] absolute top-0.5 right-0.5 border-2 border-white">
                  {cartLength}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-600 hover:text-[#0b3a1a] focus:outline-none cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="pt-2 pb-6 space-y-1 px-4">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`block px-3 py-3 rounded-lg font-bold text-xs uppercase tracking-widest ${
                      isActive
                        ? 'bg-gray-50 text-[#0b3a1a] border-l-4 border-[#d32f2f]'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-[#0b3a1a]'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenDrawer();
                }}
                className="w-full mt-4 flex items-center justify-center gap-2.5 rounded-lg py-3.5 font-black text-xs uppercase tracking-widest bg-[#d32f2f] text-white hover:bg-red-700 shadow-md cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Panier de Devis ({cartLength})</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
