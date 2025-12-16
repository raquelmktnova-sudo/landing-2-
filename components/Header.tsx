import React from 'react';
import { Phone } from 'lucide-react';

export const Header: React.FC = () => {
  const scrollToForm = () => {
    const form = document.getElementById('valuation-form');
    form?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md py-3 px-4 md:px-8 flex justify-between items-center">
      <div className="flex items-center gap-2">
        {/* Logo Text simulation */}
        <div className="text-2xl font-bold tracking-tight text-gray-900">
          NOVA<span className="text-brand-600">TERRA</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <a 
          href="tel:+34965669631" 
          className="hidden md:flex items-center gap-2 text-gray-600 hover:text-brand-600 font-medium transition-colors"
        >
          <Phone size={18} />
          <span>965 66 96 31</span>
        </a>
        <button 
          onClick={scrollToForm}
          className="bg-brand-600 hover:bg-brand-700 text-white font-semibold py-2 px-4 rounded-lg text-sm transition-colors shadow-lg shadow-brand-500/30"
        >
          Valoración Gratuita
        </button>
      </div>
    </header>
  );
};