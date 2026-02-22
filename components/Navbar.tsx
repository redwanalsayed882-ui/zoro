
import React from 'react';
import Logo from './Logo';

interface NavbarProps {
  onCtaClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onCtaClick }) => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Logo className="w-12 h-12" />
          <span className="text-xl md:text-2xl font-black tracking-tighter bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">RizeWeb</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <a 
            href="#main-video" 
            onClick={(e) => scrollToSection(e, 'main-video')}
            className="hover:text-purple-500 transition-colors"
          >
            Start
          </a>
          <a 
            href="#testimonials" 
            onClick={(e) => scrollToSection(e, 'testimonials')}
            className="hover:text-purple-500 transition-colors"
          >
            Ergebnisse
          </a>
          <button 
            onClick={onCtaClick}
            className="bg-purple-600 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-purple-700 transition-all shadow-lg shadow-purple-600/10 tracking-wide"
          >
            Analyse sichern
          </button>
        </div>

        <button className="md:hidden text-white" onClick={onCtaClick}>
          <div className="bg-purple-600 p-2 rounded-lg">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
             </svg>
          </div>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
