
import React from 'react';

const MarketingBonus: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-black border-t border-white/5">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter inline-block">
          Exklusiver Marketing-Bonus<span className="text-purple-600">:</span>
        </h2>
        
        <div className="flex flex-wrap justify-center items-center gap-2 md:gap-3 text-lg md:text-2xl font-medium text-gray-300">
          <span>Kostenfreies</span>
          <span className="bg-purple-600 text-white px-4 py-1 rounded-2xl md:rounded-3xl font-bold">
            Probevideo
          </span>
          <span>begrenzt auf 5 Unternehmen</span>
          <span className="bg-purple-600 text-white px-4 py-1 rounded-2xl md:rounded-3xl font-bold">
            pro Monat.
          </span>
        </div>
      </div>
    </section>
  );
};

export default MarketingBonus;
