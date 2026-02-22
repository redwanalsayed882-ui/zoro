
import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <img 
        src="https://i.postimg.cc/pV58f1GR/transparent-Photoroom.png" 
        alt="RizeWeb Logo" 
        className="w-full h-full object-contain filter drop-shadow-[0_0_12px_rgba(124,58,237,0.6)]"
      />
    </div>
  );
};

export default Logo;
