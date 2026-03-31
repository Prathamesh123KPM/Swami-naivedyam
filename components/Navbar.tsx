
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: any) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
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
    { name: 'Home', id: 'home' },
    { name: 'Our Story', id: 'story' },
    { name: 'Menu', id: 'menu' },
    { name: 'Franchise', id: 'franchise' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  /**
   * Visibility Logic:
   * We want the navbar to be transparent only on the Home page when the user hasn't scrolled.
   * On all other pages ('Story', 'Menu', etc.), it should have a solid background immediately 
   * so that the white text is visible against the light ivory backgrounds.
   */
  const isSolid = isScrolled || currentPage !== 'home';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isSolid ? 'bg-templeGreen py-4 shadow-lg' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex flex-col cursor-pointer" onClick={() => handleNavClick('home')}>
          <span className="font-serif text-2xl tracking-widest text-white">
            SWAMI NAIVEDYAM
          </span>
          <span className={`text-[10px] uppercase tracking-[0.2em] font-medium transition-colors ${isSolid ? 'text-gold' : 'text-gold/90'}`}>
            Where Purity Meets Tradition
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`text-[11px] uppercase tracking-[0.2em] font-bold transition-all hover:text-gold pb-1 border-b-2 ${
                currentPage === link.id 
                  ? 'text-gold border-gold' 
                  : 'text-white border-transparent'
              }`}
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => handleNavClick('franchise')}
            className="bg-maroon text-white px-6 py-2.5 rounded-sm text-[11px] uppercase tracking-widest font-bold hover:bg-gold hover:text-templeGreen transition-all duration-300 shadow-md ml-4"
          >
            Partner
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? (
            <X className="text-white" />
          ) : (
            <Menu className="text-white" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-templeGreen absolute top-full left-0 w-full p-10 flex flex-col space-y-6 border-t border-white/10 shadow-2xl animate-fade-in">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`text-left font-serif text-2xl uppercase tracking-widest transition-colors ${
                currentPage === link.id ? 'text-gold' : 'text-white'
              }`}
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => handleNavClick('franchise')}
            className="bg-maroon text-white w-full py-4 rounded-sm text-sm uppercase tracking-widest font-bold"
          >
            Partner With Us
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
