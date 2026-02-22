
import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureGraphic from './components/FeatureGraphic';
import TestimonialsGrid from './components/TestimonialsGrid';
import Footer from './components/Footer';
import CalendlyModal from './components/CalendlyModal';
import CustomCursor from './components/CustomCursor';

// Fix for 'Property does not exist on type JSX.IntrinsicElements'
const WistiaPlayer = 'wistia-player' as any;

const App: React.FC = () => {
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);
  const [isWistiaReady, setIsWistiaReady] = useState(false);
  const wistiaVideoRef = useRef<any>(null);

  const toggleCalendly = () => setIsCalendlyOpen(!isCalendlyOpen);

  useEffect(() => {
    // Initialize Wistia handle
    (window as any)._wq = (window as any)._wq || [];
    (window as any)._wq.push({ 
      id: "sqvw7e2hr2", 
      onReady: (video: any) => {
        wistiaVideoRef.current = video;
        setIsWistiaReady(true);
        // Autoplay if possible
        video.play();
      }
    });
  }, []);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500 selection:text-white overflow-x-hidden">
      <CustomCursor />
      <Navbar onCtaClick={toggleCalendly} />
      
      <main>
        {/* Hero Section Container - Designed to keep video above the fold */}
        <section id="hero-section" className="relative pt-24 md:pt-32 pb-12 overflow-hidden">
          {/* Top Notification */}
          <div className="flex justify-center mb-8 opacity-0 animate-reveal">
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-900/50 bg-purple-950/20 text-xs md:text-sm font-medium">
              <span className="w-2.5 h-2.5 rounded-full animate-neon-dot" />
              <span className="text-gray-400">Nur für Unternehmen mit über <span className="text-white">120.000€</span> Jahresumsatz</span>
            </div>
          </div>

          <Hero onCtaClick={toggleCalendly} />

          {/* Video positioned prominently in hero */}
          <div className="max-w-5xl mx-auto px-4 mt-12 opacity-0 animate-reveal delay-400">
            <div className="relative group">
              {/* Background Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-purple-900 rounded-[2rem] blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              
              <div className="relative rounded-2xl md:rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-gray-900 ring-1 ring-purple-500/20">
                <div className="w-full aspect-video">
                  <WistiaPlayer media-id="sqvw7e2hr2" aspect="1.7777777777777777"></WistiaPlayer>
                </div>
              </div>
            </div>
            
            <p className="text-center text-gray-500 text-sm mt-6 font-medium">
              <span className="inline-block animate-pulse mr-2">●</span> Live-Einblick in unsere Strategie
            </p>
          </div>
        </section>

        {/* Features / Venn Diagram Section */}
        <section className="py-24 px-4 bg-gradient-to-b from-black via-purple-950/5 to-black">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-8 tracking-tight">
              Werde sichtbar und steigere <br />
              deinen Umsatz durch <span className="text-purple-500">Kurzvideos...</span>
            </h2>
            <p className="text-gray-400 mb-16 text-lg">
              mit weniger als <span className="text-purple-500 bg-purple-500/10 px-2 py-1 rounded">4 Stunden</span> Zeitaufwand <span className="text-purple-500 bg-purple-500/10 px-2 py-1 rounded">pro Monat</span>
            </p>
            
            <FeatureGraphic />
          </div>
        </section>

        {/* Results Section */}
        <section id="testimonials" className="py-12 px-4 scroll-mt-24">
          <div className="max-w-6xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight">Echte Resultate</h2>
            <div className="w-20 h-1 bg-purple-600 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="max-w-6xl mx-auto">
             <TestimonialsGrid />
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 px-4 text-center">
           <div className="max-w-3xl mx-auto">
             <h2 className="text-4xl md:text-6xl font-black mb-12 tracking-tight">Mache jetzt den ersten Schritt.</h2>
             <button 
               onClick={toggleCalendly}
               className="group relative inline-flex items-center justify-center bg-purple-600 hover:bg-purple-700 text-white text-lg md:text-xl font-bold py-5 px-12 rounded-xl transition-all shadow-xl shadow-purple-600/20 active:scale-95 tracking-wide overflow-hidden"
             >
               <span className="relative z-10">Sichere dir deine Analyse</span>
               <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
             </button>
           </div>
        </section>
      </main>

      <Footer />
      <CalendlyModal isOpen={isCalendlyOpen} onClose={() => setIsCalendlyOpen(false)} />
    </div>
  );
};

export default App;
