
import React, { useState, useEffect, useRef } from 'react';

const ResultImage: React.FC<{ src?: string; alt: string }> = ({ src, alt }) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px',
      }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={elementRef}
      className={`w-full flex justify-center items-center p-2 transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) transform ${
        isVisible 
          ? 'opacity-100 translate-y-0 scale-100' 
          : 'opacity-0 translate-y-12 scale-95'
      }`}
    >
      <div className="relative group transition-transform duration-500 hover:scale-[1.02] w-full">
        {src ? (
          <img 
            src={src} 
            alt={alt} 
            className="w-full h-auto block rounded-2xl border border-white/10 shadow-2xl"
            style={{ maxWidth: '100%', height: 'auto' }}
          />
        ) : (
          /* Placeholder for future images */
          <div className="w-full aspect-[4/3] bg-white/5 border-2 border-dashed border-purple-500/20 rounded-3xl flex items-center justify-center text-purple-500/30 group-hover:border-purple-500/40 transition-colors">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4v16m8-8H4" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};

const TestimonialsGrid: React.FC = () => {
  return (
    <div className="w-full max-w-6xl mx-auto py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 px-4">
        {/* Result Image 1 */}
        <ResultImage 
          src="https://i.postimg.cc/SNwM1LPq/23131med-removebg-preview-00-00-00-11-Still001.png" 
          alt="Ergebnis 1" 
        />
        
        {/* Result Image 2 */}
        <ResultImage 
          src="https://i.postimg.cc/QMwfxKYs/23131med-removebg-preview-00-00-29-19-Still002.png"
          alt="Ergebnis 2" 
        />
        
        {/* Result Image 3 */}
        <ResultImage 
          src="https://i.postimg.cc/nrzK4HPH/23131med-removebg-preview-00-00-29-11-Still003.png"
          alt="Ergebnis 3" 
        />
      </div>
    </div>
  );
};

export default TestimonialsGrid;
