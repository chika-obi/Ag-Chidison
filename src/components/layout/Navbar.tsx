import { motion } from 'motion/react';
import Logo from '../ui/Logo';
import { NAV_LINKS } from '../../constants';
import { Menu, X, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500 border-b",
        scrolled ? "bg-white/95 backdrop-blur-md border-brand-border py-4 shadow-sm" : "bg-transparent border-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.a 
            href="#"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center"
          >
            <Logo />
          </motion.a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-8 text-sm font-semibold text-brand-text-muted">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="hover:text-brand-green transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            
            <div className="h-8 w-px bg-brand-border mx-2" />

            <motion.a
                href="#quote"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-brand-green text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-brand-green/20"
              >
                Request a Quote
              </motion.a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-900"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden overflow-hidden bg-white border-b border-gray-100"
      >
        <div className="px-4 pt-2 pb-6 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-lg"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center bg-brand-green text-white px-6 py-3 rounded-lg text-sm font-semibold"
          >
            Request a Quote
          </a>
        </div>
      </motion.div>
    </nav>
  );
}
