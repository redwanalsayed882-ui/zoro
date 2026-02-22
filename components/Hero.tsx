
import React from 'react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 text-center">
      <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 leading-[1.05] opacity-0 animate-reveal">
        Kostenlose <span className="text-purple-600">Content-Analyse</span>
      </h1>
      <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed opacity-0 animate-reveal delay-200">
        <span className="text-white">Schluss mit Random-Posts. In </span>
        <span className="underline decoration-purple-600 decoration-2 underline-offset-4 font-bold text-white">30 Minuten</span>
        <span className="text-white"> bekommst du einen klaren Plan, wie dein Content Kunden bringt.</span>
      </p>
      
      <div className="flex flex-col items-center gap-4 opacity-0 animate-reveal delay-300">
        <button 
          onClick={onCtaClick}
          className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white text-lg md:text-xl font-bold py-4 px-10 rounded-xl transition-all shadow-xl shadow-purple-600/20 active:scale-95 tracking-wide"
        >
          Analyse sichern
        </button>
        <span className="bg-purple-600/10 text-purple-400 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold border border-purple-500/20">
          Begrenzt auf 5 Coaches pro Monat
        </span>
      </div>
    </div>
  );
};

export default Hero;
