import React from 'react';
import { CircleDollarSign, Clock, ShieldCheck, UserCheck } from 'lucide-react';

export const WhyRequest: React.FC = () => {
  const items = [
    {
      icon: <CircleDollarSign className="text-brand-600" size={24} />,
      title: "Precio real de mercado",
      desc: "Evita perder dinero o estancar la venta. Conoce el precio exacto actual."
    },
    {
      icon: <ShieldCheck className="text-brand-600" size={24} />,
      title: "Sin compromiso y gratis",
      desc: "No te costará nada y no estás obligado a contratar nuestros servicios."
    },
    {
      icon: <UserCheck className="text-brand-600" size={24} />,
      title: "Asesoramiento personalizado",
      desc: "Análisis detallado de las características únicas de tu propiedad."
    },
    {
      icon: <Clock className="text-brand-600" size={24} />,
      title: "Respuesta en < 24 horas",
      desc: "Sabemos que tu tiempo es valioso. Rapidez y eficiencia garantizada."
    }
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">
          ¿Por qué solicitar una valoración?
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                {item.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};