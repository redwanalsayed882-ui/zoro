
import React from 'react';

interface CalendlyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CalendlyModal: React.FC<CalendlyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-sm" 
        onClick={onClose}
      />
      <div className="relative w-full max-w-4xl h-[90vh] bg-gray-900 rounded-3xl overflow-hidden border border-purple-500/30 shadow-2xl animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-purple-600 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <iframe
          src="https://calendly.com/redwanalsayed882/30min?hide_event_type_details=1&hide_gdpr_banner=1&primary_color=7c3aed"
          width="100%"
          height="100%"
          frameBorder="0"
          title="Calendly Scheduling"
          className="bg-transparent"
        ></iframe>
      </div>
    </div>
  );
};

export default CalendlyModal;
