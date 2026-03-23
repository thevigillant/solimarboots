"use client";
import React, { useState, useEffect } from "react";
import Head from "next/head";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MoveRight, Star, ShieldCheck, Leaf, Sparkles, Smile, Crown } from "lucide-react";
import { motion } from "framer-motion";

const images = [
  "/assets/images/caro1.jpg",
  "/assets/images/caro2.jpg",
  "/assets/images/caro3.jpg",
];

const features = [
  {
    icon: <Crown className="w-10 h-10 text-[#DFAB00] mb-4" />,
    title: "Conforto Superior",
    desc: "Design ergonômico que se adapta ao seu pé, proporcionando conforto durante todo o dia.",
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-[#DFAB00] mb-4" />,
    title: "Durabilidade",
    desc: "Materiais de alta qualidade que garantem resistência e longa vida útil.",
  },
  {
    icon: <Star className="w-10 h-10 text-[#DFAB00] mb-4" />,
    title: "Estilo Versátil",
    desc: "Modelos modernos que combinam perfeitamente com diversas ocasiões.",
  },
  {
    icon: <Leaf className="w-10 h-10 text-[#DFAB00] mb-4" />,
    title: "Sustentabilidade",
    desc: "Compromisso com práticas ecológicas na produção e embalagens sustentáveis.",
  },
  {
    icon: <Sparkles className="w-10 h-10 text-[#DFAB00] mb-4" />,
    title: "Tecnologia",
    desc: "Inovações para sua segurança: solados antiderrapantes e impermeabilidade.",
  },
  {
    icon: <Smile className="w-10 h-10 text-[#DFAB00] mb-4" />,
    title: "Atendimento VIP",
    desc: "Suporte dedicado e pronto para ajudar você na melhor escolha.",
  },
];

export default function Home() {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        {/* Animated Hero Carousel Section */}
        <section className="relative h-[80vh] md:h-[90vh] w-full overflow-hidden flex items-center justify-center bg-gray-900 group">
          {images.map((src, idx) => (
            <motion.div
              key={src}
              initial={{ opacity: 0 }}
              animate={{ opacity: currentIdx === idx ? 1 : 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0"
              style={{
                backgroundImage: `url(${src})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent mix-blend-multiply" />
            </motion.div>
          ))}
          
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-6 mt-10">
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl md:text-7xl font-bold specialgothic text-white drop-shadow-2xl"
            >
              Botas Feitas Para  <span className="text-[#DFAB00]">Desafiar Limites</span>
            </motion.h1>
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg md:text-2xl text-gray-200 font-medium"
            >
              Exclusividade, conforto duradouro e tecnologia avançada em cada passo.
            </motion.p>
            
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="pt-6"
            >
              <a href="/checkout" className="inline-flex items-center gap-3 bg-[#DFAB00] hover:bg-[#c09400] text-black font-bold uppercase tracking-wider py-4 px-10 rounded-full transition-all hover:scale-105 shadow-[0_0_20px_rgba(223,171,0,0.5)]">
                Compre Agora
                <MoveRight size={20} className="group-hover:translate-x-1 duration-200" />
              </a>
            </motion.div>
          </div>
          
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIdx(idx)}
                className={`w-12 h-1.5 transition-all duration-300 rounded-full ${
                  currentIdx === idx ? "bg-[#DFAB00] scale-x-110" : "bg-white/40 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </section>

        {/* Differences Section */}
        <section className="py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="specialgothic text-4xl md:text-5xl text-[#E4AF00] uppercase mb-4">
                Nosso Diferencial
              </h2>
              <p className="text-gray-600 text-lg">
                Solimar Boots vai muito além de um calçado. Nós entregamos excelência, combinando as melhores tecnologias com trabalho artesanal refinado.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {features.map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-2xl hover:border-yellow-200 hover:bg-yellow-50/20 transition-all duration-300 group"
                >
                  <div className="bg-white p-4 rounded-xl shadow-sm inline-block mb-4 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Banner CTA section */}
        <section className="relative overflow-hidden py-20 bg-gray-900 border-b-8 border-[#DFAB00]">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#DFAB00 1.5px, transparent 1.5px)', backgroundSize: '30px 30px' }}></div>
          <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Pronto para elevar seu estilo a um novo nível?
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              Descubra nossas peças exclusivas que aliam conforto excepcional e design arrebatador.
            </p>
            <a href="/checkout" className="inline-block bg-white text-gray-900 font-bold uppercase tracking-wider py-4 px-10 rounded-full transition-all hover:bg-gray-100 shadow-xl hover:shadow-2xl hover:scale-105">
              Explorar Catálogo e Comprar
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
