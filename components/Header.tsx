import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-slate-900/90 backdrop-blur-md py-4 border-b border-white/10'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          {/* Logo - Typographic representation of D-S Roofing */}
          <a href="#home" className="flex items-center group">
            <div className="flex flex-col">
              <div className="flex items-baseline">
                <span className={`text-3xl font-black tracking-tighter leading-none ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
                  D-S
                </span>
                <span className={`text-3xl font-black tracking-tighter leading-none ml-1 ${isScrolled ? 'text-brand-600' : 'text-brand-500'}`}>
                  ROOFING
                </span>
              </div>
              <div className="flex items-center space-x-2 mt-1">
                <div className={`h-0.5 w-full rounded-full ${isScrolled ? 'bg-brand-600' : 'bg-brand-500'}`}></div>
                <span className={`text-[10px] font-bold uppercase tracking-[0.2em] whitespace-nowrap ${isScrolled ? 'text-slate-500' : 'text-slate-300'}`}>
                  Plymouth & Devon
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold transition-colors hover:text-brand-500 ${
                  isScrolled ? 'text-slate-700' : 'text-slate-200'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="tel:07815578777"
              className="flex items-center space-x-2 bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-md font-bold transition-all transform hover:scale-105 shadow-lg"
            >
              <Phone size={16} />
              <span>07815 578777</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 rounded-md transition-colors ${isScrolled ? 'text-slate-800 hover:bg-slate-100' : 'text-white hover:bg-white/10'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-xl animate-fade-in-down">
          <div className="flex flex-col p-4 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-slate-800 hover:text-brand-600 hover:bg-slate-50 px-4 py-3 rounded-lg transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 pb-2">
              <a 
                href="tel:07815578777"
                className="flex justify-center items-center space-x-2 bg-brand-600 text-white py-3 rounded-lg font-bold shadow-md active:scale-95 transition-transform"
              >
                <Phone size={18} />
                <span>Call 07815 578777</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};