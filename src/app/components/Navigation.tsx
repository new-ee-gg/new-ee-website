import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMobileMenuOpen(false);

  const navItems = [
    { href: '#jobs', label: 'Jobs' },
    { href: '#talente', label: 'Für Talente' },
    { href: '#unternehmen', label: 'Für Unternehmen' },
    { href: '#ueber-uns', label: 'Über uns' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
      isScrolled
        ? 'bg-white/95 backdrop-blur-xl shadow-[0_4px_24px_-2px_rgba(0,0,0,0.08)] border-b border-gray-100/60'
        : 'bg-white/70 backdrop-blur-md'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center group relative">
            <div className="flex items-baseline gap-1 transition-transform duration-300 group-hover:scale-105">
              <span className="text-3xl text-[#ff3131] tracking-[-0.02em]">new</span>
              <span className="text-3xl text-[#4B7FA3] tracking-[-0.02em]">-ee</span>
              <div className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-[2px] bg-gradient-to-r from-[#ff3131] to-[#4B7FA3] transition-all duration-500"></div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative px-4 py-2.5 text-sm text-gray-700 hover:text-gray-900 transition-all duration-300 group"
              >
                {item.label}
                <span className="absolute bottom-1 left-4 right-4 h-[2px] bg-[#4B7FA3] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </a>
            ))}
            <a
              href="#kontakt"
              className="ml-3 px-6 py-2.5 bg-[#ff3131] text-white text-sm rounded-lg hover:bg-[#e02020] hover:shadow-[0_8px_24px_-4px_rgba(255,49,49,0.4)] transition-all duration-300 relative overflow-hidden group"
            >
              <span className="relative z-10">Kontakt</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#e02020] to-[#ff3131] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2.5 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-6 border-t border-gray-100/60 bg-white/95 backdrop-blur-xl">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="px-4 py-3 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#kontakt"
                onClick={closeMenu}
                className="mx-4 mt-3 px-6 py-3 bg-[#ff3131] text-white text-sm rounded-lg hover:bg-[#e02020] transition-colors text-center"
              >
                Kontakt
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
