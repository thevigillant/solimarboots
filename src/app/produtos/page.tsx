"use client";
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ShoppingCart, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const products = [
  { id: 1, name: "Bota Texana Especial", price: 499.90, img: "/assets/images/texana.png", rating: 5 },
  { id: 2, name: "Bota Texana Cactus", price: 549.90, img: "/assets/images/texanacactus.png", rating: 4 },
  { id: 3, name: "Bota Texana Lux", price: 399.90, img: "/assets/images/texanalux.png", rating: 5 },
  { id: 4, name: "Bota Texana Rodeio", price: 699.90, img: "/assets/images/texanarodeio.png", rating: 5 },
  { id: 5, name: "Bota Texana Scorpion", price: 599.90, img: "/assets/images/texanascorpion.png", rating: 4 },
  { id: 6, name: "Bota Black Edition", price: 449.90, img: "/assets/images/card1blackboot.jpg", rating: 5 },
];

export default function Produtos() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="specialgothic text-4xl md:text-5xl text-gray-900 uppercase tracking-widest mb-4">Nossa Coleção</h1>
        <p className="text-gray-500 mb-10 text-lg max-w-2xl">Descubra as texturas, cores e o conforto que fazem da Solimar Boots uma referência. Cada bota é desenhada pensando em você.</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((p, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              key={p.id} 
              className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-300 overflow-hidden group flex flex-col"
            >
              <div className="w-full h-80 bg-gray-100 relative overflow-hidden flex items-center justify-center p-6">
                <div className="absolute inset-0 bg-[#DFAB00]/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 duration-300" />
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  src={p.img} 
                  alt={p.name} 
                  className="max-h-full max-w-full object-contain relative z-20 mix-blend-multiply" 
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex text-yellow-500 mb-2">
                  {[...Array(p.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  {[...Array(5-p.rating)].map((_, i) => <Star key={i} size={16} />)}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 font-mono">{p.name}</h3>
                <p className="text-2xl text-[#DFAB00] specialgothic mt-auto mb-4 tracking-wider">
                  R$ {p.price.toFixed(2).replace('.', ',')}
                </p>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <a 
                    href="/checkout"
                    className="w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-[#DFAB00] hover:text-white text-white font-medium py-3 rounded-xl transition-colors duration-300 shadow-lg shadow-gray-900/20"
                  >
                    <ShoppingCart size={20} /> Comprar Agora
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
