import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';

const navLinks = ['Home', 'Products', 'About', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0D0D0D]/95 backdrop-blur-md border-b border-[#FF6B00]/20 shadow-[0_4px_30px_rgba(255,107,0,0.1)]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo('home')}>
            <span className="text-3xl">🥨</span>
            <div>
              <span className="font-display text-2xl text-white tracking-widest">CRUNCH</span>
              <span className="font-display text-2xl text-[#FF6B00] tracking-widest">CO</span>
            </div>
          </motion.div>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.button
                key={link}
                onClick={() => scrollTo(link)}
                whileHover={{ color: '#FF6B00' }}
                className="font-body font-medium text-sm tracking-widest uppercase text-gray-300 transition-colors"
              >
                {link}
              </motion.button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(255,107,0,0.5)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('products')}
              className="flex items-center gap-2 bg-[#FF6B00] text-white px-5 py-2 rounded-full font-body font-semibold text-sm tracking-wide"
            >
              <ShoppingBag size={16} />
              Order Now
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setOpen(!open)} className="md:hidden text-white p-2">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#1A1A1A] border-t border-[#FF6B00]/20 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="text-left font-body font-medium text-gray-200 tracking-widest uppercase text-sm py-2 border-b border-white/5"
                >
                  {link}
                </button>
              ))}
              <button
                onClick={() => scrollTo('products')}
                className="mt-2 bg-[#FF6B00] text-white px-5 py-3 rounded-full font-body font-semibold text-sm tracking-wide"
              >
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
