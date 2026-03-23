"use client";
import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

export default function Footer() {
  return (
    <footer className="bg-white text-center md:text-left mt-auto border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="flex flex-col items-center md:items-start gap-3">
            <h5 className="specialgothic text-2xl text-[#E4AF00] uppercase tracking-wide">
              Contato
            </h5>
            <div className="flex items-start gap-2 text-gray-600 mt-2">
              <MapPin className="mt-1 text-[#DFAB00] shrink-0" size={18} />
              <p>Rua Francisco Porto da Silva, 99<br />Cidade, Estado</p>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Phone className="text-[#DFAB00] shrink-0" size={18} />
              <p>(34) 9 9256-3217</p>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Mail className="text-[#DFAB00] shrink-0" size={18} />
              <p>solimarboots@gmail.com</p>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start gap-3">
            <h5 className="specialgothic text-2xl text-[#E4AF00] uppercase tracking-wide">
              Redes Sociais
            </h5>
            <p className="text-gray-500 mb-2">Conecte-se conosco para ficar por dentro das novidades.</p>
            <div className="flex flex-col gap-3 w-full md:w-auto mt-2">
              <a href="#" className="flex items-center gap-3 text-gray-600 hover:text-black hover:-translate-y-1 transition-all">
                <div className="bg-[#f2f2f2] p-2 rounded-full"><FacebookIcon /></div> Facebook
              </a>
              <a href="https://www.instagram.com/solimarboots/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-600 hover:text-black hover:-translate-y-1 transition-all">
                <div className="bg-[#f2f2f2] p-2 rounded-full"><InstagramIcon /></div> Instagram
              </a>
            </div>
          </div>

        </div>
      </div>
      
      <div className="bg-[#1c1c1c] text-neutral-300 py-4 text-center mt-4">
        © {new Date().getFullYear()} Solimar Boots. Todos os direitos reservados.
      </div>
    </footer>
  );
}
