import React from 'react';
import { Check } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-16 px-4 bg-gray-50 border-t border-gray-200">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          ¿Por qué elegir <span className="text-brand-600">Novaterra?</span>
        </h2>
        <p className="text-gray-600 text-lg">
          Somos especialistas en San Vicente, Alicante, El Campello, Mutxamel y Sant Joan d'Alacant, con años de experiencia y propietarios satisfechos.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid gap-8">
        {/* Card 1 */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-md border-l-4 border-brand-600 flex flex-col md:flex-row gap-6 items-start">
            <div className="flex-shrink-0 bg-red-100 p-3 rounded-full">
                <Check className="text-brand-600" size={28} />
            </div>
            <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Experiencia Local Comprobada</h3>
                <p className="text-gray-600">
                    Conocemos cada calle de San Vicente y L'Alacantí. No somos una franquicia impersonal, somos expertos en tu zona, lo que nos permite valorar tu casa con precisión quirúrgica.
                </p>
            </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-md border-l-4 border-brand-600 flex flex-col md:flex-row gap-6 items-start">
            <div className="flex-shrink-0 bg-red-100 p-3 rounded-full">
                <Check className="text-brand-600" size={28} />
            </div>
            <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Transparencia Total</h3>
                <p className="text-gray-600">
                    Sin comisiones ocultas ni sorpresas de última hora. Te explicamos los costes, los impuestos y el beneficio neto que obtendrás desde el primer minuto.
                </p>
            </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-md border-l-4 border-brand-600 flex flex-col md:flex-row gap-6 items-start">
            <div className="flex-shrink-0 bg-red-100 p-3 rounded-full">
                <Check className="text-brand-600" size={28} />
            </div>
            <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Cartera de Compradores Activa</h3>
                <p className="text-gray-600">
                    Ya tenemos personas buscando casa en tu zona. Es posible que tu comprador ideal ya esté en nuestra base de datos esperando una propiedad como la tuya.
                </p>
            </div>
        </div>
      </div>
    </section>
  );
};