
import React from 'react';
import Logo from './Logo';

const FeatureGraphic: React.FC = () => {
  return (
    <div className="relative h-72 md:h-96 flex items-center justify-center opacity-0 animate-reveal delay-400">
      {/* Venn Diagram Container */}
      <div className="relative flex items-center justify-center w-full max-w-4xl">
        
        {/* Left Circle - Planbare Reichweite */}
        <div className="w-52 h-52 md:w-64 md:h-64 rounded-full border-2 border-purple-500/40 flex items-center justify-center text-center p-6 bg-purple-900/5 shadow-[0_0_30px_rgba(124,58,237,0.05)] -mr-10 md:-mr-16 z-0">
          <span className="text-sm md:text-lg font-extrabold text-white leading-tight drop-shadow-md pr-8 md:pr-12">
            Planbare<br />
            <span className="text-purple-400">Reichweite</span>
          </span>
        </div>
        
        {/* Intersection Logo Area - Smaller circle, hides lines cleanly */}
        <div className="z-20 -mx-4">
           <div className="relative flex items-center justify-center">
              {/* This mask hides the intersection of the two side circles */}
              <div className="absolute inset-0 bg-black rounded-full scale-90 blur-sm"></div>
              {/* Logo itself is smaller as requested */}
              <Logo className="w-12 h-12 md:w-20 md:h-20 relative z-30 drop-shadow-[0_0_15px_rgba(124,58,237,0.5)]" />
           </div>
        </div>

        {/* Right Circle - Automatisierte Kundengewinnung */}
        <div className="w-52 h-52 md:w-64 md:h-64 rounded-full border-2 border-purple-500/40 flex items-center justify-center text-center p-6 bg-purple-900/5 shadow-[0_0_30px_rgba(124,58,237,0.05)] -ml-10 md:-ml-16 z-0">
          <span className="text-sm md:text-lg font-extrabold text-white leading-tight drop-shadow-md pl-8 md:pl-12">
            Automatisierte<br />
            <span className="text-purple-400">Kundengewinnung</span>
          </span>
        </div>

      </div>
    </div>
  );
};

export default FeatureGraphic;
