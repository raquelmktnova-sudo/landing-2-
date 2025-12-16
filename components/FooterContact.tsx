import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export const FooterContact: React.FC = () => {
  return (
    <>
      <section className="bg-brand-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Información de Contacto</h2>
          
          <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <div className="bg-white text-brand-600 p-3 rounded-full mb-4">
                <Phone size={24} />
              </div>
              <p className="font-semibold text-lg">965 66 96 31</p>
              <p className="text-brand-100 text-sm">Lunes a Viernes 9h - 20h</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="bg-white text-brand-600 p-3 rounded-full mb-4">
                <Mail size={24} />
              </div>
              <p className="font-semibold text-lg break-all">info@novaterra-home.com</p>
              <p className="text-brand-100 text-sm">Respondemos rápido</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="bg-white text-brand-600 p-3 rounded-full mb-4">
                <MapPin size={24} />
              </div>
              <p className="font-semibold text-lg">San Vicente del Raspeig</p>
              <p className="text-brand-100 text-sm">Alicante, 03690</p>
            </div>
          </div>

          <div className="mt-12">
            <p className="text-2xl font-bold mb-6">¿A qué esperas?</p>
            <button 
              onClick={() => document.getElementById('valuation-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-brand-600 font-bold py-4 px-10 rounded-xl shadow-lg hover:bg-gray-100 transition-colors text-lg"
            >
              Quiero mi valoración GRATIS ahora
            </button>
            <p className="mt-4 text-sm text-brand-200">El mercado cambia constantemente. No esperes más.</p>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-8 px-4 text-center text-sm">
        <div className="max-w-6xl mx-auto">
          <p className="mb-4">&copy; {new Date().getFullYear()} Novaterra Inmobiliaria. Todos los derechos reservados.</p>
          <div className="flex justify-center gap-4">
            <a href="#" className="hover:text-white transition-colors">Aviso Legal</a>
            <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Política de Cookies</a>
          </div>
        </div>
      </footer>
    </>
  );
};