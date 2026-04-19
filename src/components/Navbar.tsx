import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

export function Navbar({ onBookClick }: { onBookClick: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Packages', href: '#packages' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent',
          isScrolled
            ? 'bg-charcoal-900/80 backdrop-blur-md py-4 border-charcoal-800 shadow-lg'
            : 'bg-transparent py-6'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <a href="#" className="flex flex-col items-start group">
            <span className="font-serif text-2xl md:text-3xl font-semibold tracking-wider text-nude-100 group-hover:text-gold-500 transition-colors duration-300">
              FARHAT'S
            </span>
            <span className="text-[10px] md:text-xs tracking-[0.2em] text-gold-500 uppercase">
              Beauty Studio
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.2em] font-medium text-nude-400 hover:text-gold-500 transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={onBookClick}
              className="px-8 py-3 bg-gold-500 text-charcoal-900 text-[11px] uppercase tracking-[0.2em] font-bold rounded-none hover:bg-nude-100 transition-all duration-300 transform hover:-translate-y-1"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-nude-200 hover:text-gold-500 transition-colors p-2"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-7 h-7" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-charcoal-900 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-charcoal-800">
              <div className="flex flex-col items-start">
                <span className="font-serif text-2xl font-semibold tracking-wider text-nude-100">
                  FARHAT'S
                </span>
                <span className="text-[10px] tracking-[0.2em] text-gold-500 uppercase">
                  Beauty Studio
                </span>
              </div>
              <button
                className="text-nude-200 hover:text-gold-500 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="w-8 h-8" />
              </button>
            </div>
            
            <div className="flex-1 flex flex-col items-center justify-center space-y-8 p-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-serif text-nude-200 hover:text-gold-500 transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onBookClick();
                }}
                className="mt-8 px-8 py-4 bg-gold-500 text-charcoal-900 text-lg font-semibold w-full max-w-xs"
              >
                Book Appointment
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
