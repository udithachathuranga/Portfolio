import React from 'react';
import { Gitlab, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Footer = () => {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-darkBg border-t border-darkBorder/40 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="text-center md:text-left">
          <span className="font-sans text-lg font-bold bg-gradient-to-r from-accentPrimary to-accentSecondary bg-clip-text text-transparent">
            {personalInfo.name}
          </span>
          <span className="block text-slate-500 text-xs mt-1">
            Software Engineer / Associate Software Engineer
          </span>
        </div>

        <div className="flex items-center space-x-6">
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-accentPrimary transition-colors duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={personalInfo.gitlab}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-accentSecondary transition-colors duration-300"
            aria-label="GitLab"
          >
            <Gitlab size={18} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-slate-500 hover:text-rose-400 transition-colors duration-300"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 text-center md:text-right">
          <p className="text-slate-500 text-xs">
            &copy; 2026 {personalInfo.name}. All rights reserved.
          </p>
          
          <button
            onClick={handleScrollToTop}
            className="p-2 rounded bg-darkCard border border-darkBorder hover:border-slate-500 text-slate-400 hover:text-slate-100 transition-all duration-300 cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp size={14} />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
