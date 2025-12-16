import React from 'react';
import { MapPin, ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToForm = () => {
    const form = document.getElementById('valuation-form');
    form?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-[550px] w-full flex items-center justify-center text-center px-4 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=2" 
          alt="San Vicente del Raspeig y Alicante" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-gray-50"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <div className="inline-flex items-center gap-1 bg-brand-600/90 text-white px-3 py-1 rounded-full text-xs font-semibold mb-6 uppercase tracking-wider backdrop-blur-sm">
          <MapPin size={12} />
          San Vicente · Alicante · El Campello · Mutxamel · Sant Joan
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
          ¿Te has preguntado cuánto <span className="text-brand-500">vale tu casa hoy?</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed drop-shadow-md">
          El mercado ha cambiado. Descubre el valor real de venta de tu vivienda con nuestro informe profesional gratuito. Sin compromiso.
        </p>

        <button 
          onClick={scrollToForm}
          className="bg-brand-600 hover:bg-brand-700 text-white text-lg font-bold py-4 px-8 rounded-xl shadow-xl shadow-brand-900/40 transform hover:scale-105 transition-all duration-300 flex items-center gap-2"
        >
          Solicitar Valoración Gratuita
        </button>
        
        <div className="mt-12 animate-bounce text-white/70">
          <ChevronDown size={32} />
        </div>
      </div>
    </section>
  );
};