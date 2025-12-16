import React from 'react';
import { Camera, FileCheck, TrendingUp } from 'lucide-react';

export const Services: React.FC = () => {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Cómo te ayudamos a vender
          </h2>
          <p className="text-gray-500">Servicio integral de principio a fin</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Service 1 */}
          <div className="bg-white border border-gray-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center group">
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-600 transition-colors duration-300">
              <Camera size={32} className="text-brand-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Marketing Profesional</h3>
            <p className="text-gray-600">
              Fotografía de alta calidad, tour virtual y posicionamiento premium en portales como Idealista y Fotocasa para destacar sobre la competencia.
            </p>
          </div>

          {/* Service 2 */}
          <div className="bg-white border border-gray-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center group">
             <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-600 transition-colors duration-300">
              <TrendingUp size={32} className="text-brand-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Valoración Precisa</h3>
            <p className="text-gray-600">
              No especulamos. Utilizamos Big Data y datos reales del Registro de la Propiedad para fijar el precio máximo de venta posible.
            </p>
          </div>

          {/* Service 3 */}
          <div className="bg-white border border-gray-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center group">
             <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-600 transition-colors duration-300">
              <FileCheck size={32} className="text-brand-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Gestión Legal Completa</h3>
            <p className="text-gray-600">
              Nos encargamos de certificados, notas simples, herencias y notaría. Tú solo te preocupas de firmar y recibir tu dinero.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};