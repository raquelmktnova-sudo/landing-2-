import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Testimonial } from '../types';

export const Testimonials: React.FC = () => {
  const reviews: Testimonial[] = [
    {
      name: "María García",
      location: "San Vicente del Raspeig",
      rating: 5,
      text: "Vendimos nuestra casa en tiempo récord. El equipo fue muy profesional, nos mantuvieron informados en todo momento y consiguieron el precio que queríamos."
    },
    {
      name: "Carlos Martínez",
      location: "Alicante",
      rating: 5,
      text: "Solicité la valoración gratuita y me sorprendió lo detallada que fue. Al final decidí vender con ellos y la experiencia fue de 10. Recomendables."
    }
  ];

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block bg-red-100 text-brand-700 px-4 py-1 rounded-full text-sm font-semibold mb-4">
            ★ Opiniones Verificadas
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Lo que dicen nuestros <span className="text-brand-600">clientes</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            La satisfacción de nuestros clientes es nuestra mejor carta de presentación.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative">
              <div className="absolute top-6 right-8 opacity-10">
                <Quote size={60} className="text-brand-600" />
              </div>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-600 text-lg">
                  {review.name.charAt(0)}{review.name.split(' ')[1].charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{review.name}</h4>
                  <p className="text-sm text-gray-500">{review.location}</p>
                </div>
              </div>

              <div className="flex text-yellow-400 mb-4 gap-1">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>

              <p className="text-gray-700 italic leading-relaxed">
                "{review.text}"
              </p>
            </div>
          ))}
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 text-center">
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-brand-600 mb-2">4.9/5</div>
                <div className="text-sm text-gray-500">Valoración media</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-brand-600 mb-2">98%</div>
                <div className="text-sm text-gray-500">Clientes Satisfechos</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-brand-600 mb-2">100%</div>
                <div className="text-sm text-gray-500">Transparencia</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-brand-600 mb-2">24h</div>
                <div className="text-sm text-gray-500">Respuesta</div>
            </div>
        </div>
      </div>
    </section>
  );
};