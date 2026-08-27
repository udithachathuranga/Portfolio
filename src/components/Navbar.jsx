import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const scrollPosition = window.scrollY + 120;
      for (const link of navLinks) {
        const el = document.querySelector(link.href);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.href.substring(1));
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth',
      });
      setActiveSection(href.substring(1));
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-darkBg/80 border-b border-darkBorder/50 backdrop-blur-md shadow-lg shadow-black/10'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex-shrink-0">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="font-sans text-xl font-bold tracking-tight bg-gradient-to-r from-accentPrimary to-accentSecondary bg-clip-text text-transparent transition duration-300 hover:opacity-80"
            >
              {personalInfo.name}
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  activeSection === link.href.substring(1)
                    ? 'text-accentPrimary font-semibold'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-darkCardMuted/40'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a
              href={personalInfo.cvUrl}
              download
              className="inline-flex items-center gap-2 px-4 py-2 border border-accentPrimary/50 rounded-lg text-sm font-medium text-slate-100 bg-accentPrimary/10 hover:bg-accentPrimary hover:border-accentPrimary hover:shadow-lg hover:shadow-accentPrimary/20 transition-all duration-300 cursor-pointer"
            >
              <Download size={16} />
              Download CV
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-100 hover:bg-darkCardMuted/50 focus:outline-none transition duration-300"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`md:hidden fixed inset-x-0 top-[60px] bg-darkBg/95 border-b border-darkBorder backdrop-blur-lg shadow-2xl transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible pointer-events-none'
        }`}
      >
        <div className="px-4 pt-3 pb-6 space-y-2 sm:px-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`block px-4 py-3 rounded-lg text-base font-medium transition duration-300 ${
                activeSection === link.href.substring(1)
                  ? 'bg-accentPrimary/10 text-accentPrimary font-semibold border-l-4 border-accentPrimary'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-darkCardMuted/55'
              }`}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-darkBorder/60 px-4">
            <a
              href={personalInfo.cvUrl}
              download
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 bg-accentPrimary hover:bg-accentPrimary/90 text-slate-100 font-medium rounded-lg shadow-lg shadow-accentPrimary/20 transition duration-300 cursor-pointer"
            >
              <Download size={18} />
              Download CV
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
