import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { openBookingModal, setStep } = useBooking();

  const handleBookNow = () => {
    setStep(1);
    openBookingModal();
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'Fleet', 'How It Works', 'Pricing', 'Reviews', 'Contact'];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-navy-dark/95 backdrop-blur-xl border-b border-white/10 shadow-2xl'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo - Full EON Neon Car Logo */}
        <motion.div 
          className="cursor-pointer h-40"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.3 }}
        >
          <motion.img 
            src="src/assets/keyo.png"
            alt="KEYO MOBILITY SERVICES LLP"
            className="h-full object-contain drop-shadow-2xl"
            animate={{ 
              filter: [
                'drop-shadow(0 0 10px rgba(6, 182, 212, 0.4))',
                'drop-shadow(0 0 20px rgba(6, 182, 212, 0.7))',
                'drop-shadow(0 0 10px rgba(6, 182, 212, 0.4))'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            whileHover={{
              filter: 'drop-shadow(0 0 30px rgba(6, 182, 212, 0.9))'
            }}
          />
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <motion.a
              key={link}
              href={`#${link.toLowerCase().replace(' ', '-')}`}
              className="text-gray-300 font-space-grotesk font-medium text-sm relative group"
              whileHover={{ scale: 1.05 }}
            >
              {link}
              <motion.span
                className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-primary rounded-full group-hover:bg-orange-gradient"
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="absolute inset-0 rounded opacity-0 group-hover:opacity-100 shadow-lg shadow-orange-primary/20"
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </div>

        {/* Desktop CTA Section */}
        <div className="hidden md:flex items-center gap-8">
          <motion.div 
            className="flex items-center gap-2 text-gray-300 group"
            whileHover={{ x: 5 }}
          >
            <motion.div
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Phone size={18} className="group-hover:text-orange-primary transition-colors" />
            </motion.div>
            <span className="font-space-grotesk font-medium group-hover:text-orange-primary transition-colors">+91 123 456 7890</span>
          </motion.div>
          <motion.button
            onClick={handleBookNow}
            className="px-8 py-3 bg-orange-gradient text-white font-outfit font-semibold rounded-lg relative overflow-hidden group"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.96 }}
          >
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-orange-light to-orange-primary opacity-0 group-hover:opacity-50"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="relative">Book Now</span>
            <motion.span
              className="absolute inset-0 rounded-lg shadow-lg shadow-orange-primary/0 group-hover:shadow-orange-primary/80"
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          className="md:hidden text-white relative"
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.div
            animate={{ rotate: isOpen ? 90 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.div>
        </motion.button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-navy-dark/98 backdrop-blur-xl border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase().replace(' ', '-')}`}
                  className="block text-gray-300 font-space-grotesk py-2 relative group"
                  onClick={() => setIsOpen(false)}
                  whileHover={{ x: 5, color: '#ff8c00' }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.span
                    className="absolute -left-2 top-2 w-1 h-1 bg-orange-primary rounded-full"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  {link}
                </motion.a>
              ))}
              <div className="flex items-center gap-2 text-gray-300 py-4 border-t border-white/10">
                <Phone size={18} />
                <span className="font-space-grotesk">+91 123 456 7890</span>
              </div>
              <motion.button
                onClick={handleBookNow}
                className="w-full px-6 py-3 bg-orange-gradient text-white font-outfit font-semibold rounded-lg relative overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-orange-light to-orange-primary opacity-0 group-hover:opacity-50"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <span className="relative">Book Now</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
