import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { LeadForm as LeadFormType } from '../types';

export const LeadForm: React.FC = () => {
  const [formData, setFormData] = useState<LeadFormType>({
    name: '',
    email: '',
    phone: '',
    address: '',
    type: 'Piso',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <div id="valuation-form" className="max-w-xl mx-auto -mt-20 relative z-20 bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center border-t-4 border-brand-600 m-4">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
          <CheckCircle size={40} />
        </div>
        <h3 className="text-3xl font-bold text-gray-900 mb-4">¡Solicitud Recibida!</h3>
        <p className="text-gray-600 text-lg mb-6">
          Gracias {formData.name}, hemos recibido los datos de tu propiedad. Un experto de Novaterra te contactará en las próximas 24 horas con tu valoración preliminar.
        </p>
        <button className="text-brand-600 font-semibold hover:underline">
          Volver al inicio
        </button>
      </div>
    );
  }

  return (
    <div id="valuation-form" className="max-w-xl mx-auto -mt-24 relative z-20 bg-white rounded-2xl shadow-2xl overflow-hidden mx-4 mb-16">
      <div className="bg-brand-600 p-6 text-center">
        <h2 className="text-2xl font-bold text-white">Solicita tu Valoración Gratuita</h2>
        <p className="text-brand-100 text-sm mt-2">Completa el formulario y recibe tu informe en 24h</p>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Nombre completo *</label>
          <input 
            required
            type="text" 
            name="name"
            placeholder="Tu nombre"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Teléfono *</label>
            <input 
              required
              type="tel" 
              name="phone"
              placeholder="600 000 000"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Email *</label>
            <input 
              required
              type="email" 
              name="email"
              placeholder="tu@email.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Dirección de la propiedad *</label>
          <input 
            required
            type="text" 
            name="address"
            placeholder="Calle, número, zona..."
            value={formData.address}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Tipo de vivienda</label>
          <select 
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all bg-white"
          >
            <option value="Piso">Piso</option>
            <option value="Chalet">Chalet / Casa Independiente</option>
            <option value="Adosado">Adosado</option>
            <option value="Ático">Ático</option>
            <option value="Otro">Otro</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Comentarios (Opcional)</label>
          <textarea 
            name="message"
            rows={2}
            placeholder="¿Reformado? ¿Tiene ascensor? Cuéntanos algo más..."
            value={formData.message}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all resize-none"
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className={`w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-lg ${loading ? 'opacity-70 cursor-not-allowed' : 'transform hover:-translate-y-1'}`}
        >
          {loading ? 'Enviando...' : (
            <>
              <Send size={20} />
              Solicitar Valoración Gratuita
            </>
          )}
        </button>

        <p className="text-xs text-center text-gray-500 mt-4">
          * Tus datos están 100% protegidos. Al enviar aceptas nuestra política de privacidad y el contacto comercial para esta gestión.
        </p>
      </form>
    </div>
  );
};