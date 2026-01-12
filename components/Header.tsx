
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Open Source', href: '#open-source' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-slate-900/80 backdrop-blur-md py-3 border-b border-slate-800' : 'bg-transparent py-5'
      }`}
    >
      <nav className="container mx-auto px-6 flex items-center justify-between">
        <a href="#" className="text-xl font-bold gradient-text tracking-tighter">
          ELAMARAN.B
        </a>
        <ul className="hidden md:flex space-x-8 text-sm font-medium text-slate-400">
          {navItems.map((item) => (
            <li key={item.name}>
              <a 
                href={item.href} 
                className="hover:text-indigo-400 transition-colors"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="md:hidden">
            {/* Mobile menu icon could go here if needed, keeping it minimal for now */}
        </div>
      </nav>
    </header>
  );
};

export default Header;
