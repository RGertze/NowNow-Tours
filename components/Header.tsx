import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const MenuIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
  </svg>
);

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const Logo: React.FC<{ className?: string; isDark?: boolean }> = ({ className = "w-12 h-12", isDark = false }) => (
  <img
    src={isDark ? '/images/brand/now-now-logo.png' : '/images/brand/now-now-logo-white.png'}
    alt="Now Now Tours & Safaris logo"
    className={`${className} object-contain`}
  />
);

const Header: React.FC = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { name: 'Home', id: '', type: 'route' },
    { name: 'About', id: 'about', type: 'route' },
    { name: 'Adventures', id: 'adventures', type: 'route' },
    { name: 'Upcoming', id: 'upcoming', type: 'route' },
    { name: 'Gallery', id: 'gallery', type: 'route' },
    { name: 'Resources', id: 'resources', type: 'route' },
    { name: 'Request Tour', id: 'request', type: 'route' },
  ];

  const handleNavigation = (link: (typeof navLinks)[0]) => {
    if (link.type === 'route') {
      if (link.name === 'Home') {
        navigate('/');
      } else {
        navigate(`/${link.id}`);
      }
    } else {
      document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
        ? 'bg-white/80 shadow-lg backdrop-blur-xl border-b border-white/20 py-3'
        : 'bg-transparent py-5'
      }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNavigation(navLinks[0]); }}
          className={`flex items-center gap-3 transition-all duration-300 hover:opacity-80 ${isScrolled ? 'text-baobab-800' : 'text-white drop-shadow-md'
            }`}
          title="Now Now Tours & Safaris"
        >
          <Logo className="w-14 h-14" isDark={isScrolled} />
          <div className="flex flex-col leading-tight">
            <span className="text-xl font-bold tracking-tight">Now Now Tours</span>
            <span className="text-xs opacity-80">Tours &amp; Safaris</span>
          </div>
        </a>

        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => { e.preventDefault(); handleNavigation(link); }}
              className={`font-medium transition-all duration-300 transform hover:scale-105 relative group ${isScrolled
                  ? 'text-baobab-800 hover:text-sunset-600'
                  : 'text-white hover:text-sunset-200 text-shadow-sm'
                }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${isScrolled ? 'bg-gradient-to-r from-sunset-500 to-safari-500' : 'bg-white'
                }`}></span>
            </a>
          ))}
        </nav>

        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`focus:outline-none transition-colors duration-300 ${isScrolled ? 'text-baobab-800' : 'text-white'
              }`}
          >
            {isOpen ? <CloseIcon className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden`}>
        <nav className="flex flex-col items-center bg-white/98 backdrop-blur-md shadow-xl border-t border-safari-100 py-6">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => { e.preventDefault(); handleNavigation(link); }}
              className="block py-3 px-6 text-baobab-700 hover:text-sunset-600 w-full text-center font-medium transition-colors duration-300 hover:bg-safari-50 rounded-lg mx-4"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;