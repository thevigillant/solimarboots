"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="bg-[#DFAB00] text-white py-2 px-6 flex justify-between md:justify-center items-center gap-10 text-sm md:text-base font-semibold shadow-inner">
        <a href="https://wa.me/+5534991913336" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <Phone size={18} /> <span className="hidden sm:inline">+55 (34) 99191-3336</span>
        </a>
        <div className="specialgothic uppercase tracking-widest text-lg drop-shadow-md">Solimar Boots</div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-black transition-colors"><FacebookIcon /></a>
          <a href="https://www.instagram.com/solimarboots/" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors"><InstagramIcon /></a>
          <a href="https://wa.me/+5534991913336" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors"><Phone size={18} /></a>
        </div>
      </div>

      <nav className="bg-white sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/">
                <img className="h-12 w-12 rounded-full cursor-pointer border-2 border-[#DFAB00] hover:scale-105 transition-transform" src="/assets/images/navbotasLOGO.png" alt="Solimar Boots" />
              </Link>
            </div>
            <div className="hidden md:ml-6 md:flex md:space-x-8">
              <Link href="/" className="text-gray-900 border-b-2 border-[#DFAB00] px-1 pt-1 text-sm font-medium hover:text-[#DFAB00] transition-colors">Início</Link>
              <Link href="#" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors">Descontos</Link>
              <Link href="/produtos" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors">Produtos</Link>
            </div>
            <div className="hidden md:flex items-center">
              <Link href="/checkout" className="group relative">
                <div className="absolute -inset-1 blur opacity-20 group-hover:opacity-60 transition duration-200 bg-[#DFAB00] rounded-full"></div>
                <ShoppingCart className="relative h-8 w-8 text-[#DFAB00] cursor-pointer hover:scale-110 transition-transform drop-shadow" />
              </Link>
            </div>
            <div className="-mr-2 flex items-center md:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#DFAB00]">
                <span className="sr-only">Open main menu</span>
                {isOpen ? <X className="block h-6 w-6" aria-hidden="true" /> : <Menu className="block h-6 w-6" aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="pt-2 pb-3 space-y-1">
                <Link href="/" className="bg-yellow-50 border-[#DFAB00] text-[#DFAB00] block pl-3 pr-4 py-2 border-l-4 text-base font-medium">Início</Link>
                <Link href="#" className="border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium">Descontos</Link>
                <Link href="/produtos" className="border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium">Produtos</Link>
                <Link href="/checkout" className="border-transparent text-[#DFAB00] hover:bg-yellow-50 flex items-center gap-2 block pl-3 pr-4 py-2 border-l-4 text-base font-medium font-bold">
                  <ShoppingCart size={18} /> Carrinho
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
