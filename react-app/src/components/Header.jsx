import React, { useState } from 'react';
import logo from '../assets/logos/a.svg';

const Header = () => {
  const [activeLink, setActiveLink] = useState('Mjeshtrit');

  const navLinks = [
    { name: 'Mjeshtrit', href: '#mjeshtrit' },
    { name: 'Si funksionon', href: '#si-funksionon' },
    { name: 'Rezervimet e mia', href: '#rezervimet' },
  ];

  return (
    <header className="w-full bg-[#eef2ff]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <a href="/" className="flex items-center">
          <img 
            src={logo} 
            alt="Ndreqe Logo" 
            className="h-8 w-auto object-contain" 
          />
        </a>

        {/* Navigimi në mes */}
        <nav className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => {
            const isActive = activeLink === link.name;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActiveLink(link.name)}
                className={`relative py-2 text-[15px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#5243e2]'
                    : 'text-[#1d2238] hover:text-[#5243e2]'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#5243e2] rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Butonat në të djathtë */}
        <div className="flex items-center gap-7">
          <a
            href="#kycu"
            className="text-[15px] font-semibold text-[#5243e2] hover:text-[#4032c9] transition-colors"
          >
            Kyçu
          </a>
          <a
            href="#rezervo"
            className="bg-[#5243e2] hover:bg-[#4032c9] text-white text-[15px] font-semibold px-7 py-2.5 rounded-full transition-colors"
          >
            Rezervo
          </a>
        </div>

      </div>
    </header>
  );
};

export default Header;