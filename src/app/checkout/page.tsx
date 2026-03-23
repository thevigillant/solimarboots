"use client";
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CreditCard, Trash2, ShieldCheck, Banknote, HelpCircle, ShoppingCart } from 'lucide-react';

export default function Checkout() {
  const [quantities, setQuantities] = useState<Record<number, number>>({ 1: 1 });
  const [method, setMethod] = useState("pix");
  
  const product = {
    id: 1, 
    name: "Bota Texana Especial", 
    price: 499.90, 
    img: "/assets/images/texana.png",
  };

  const handleQty = (amt: number) => {
    setQuantities(p => ({ ...p, [product.id]: Math.max(1, (p[product.id] || 1) + amt) }));
  };

  const qty = quantities[product.id] || 1;
  const subTotal = product.price * qty;
  const total = subTotal + 15.00; // frete

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <h1 className="specialgothic text-4xl text-gray-900 mb-8 border-b-4 border-[#DFAB00] pb-2 inline-block">Finalizar Compra</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            {/* Carrinho Section */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><ShoppingCart size={24} className="text-[#DFAB00]" /> Meu Carrinho</h2>
              
              <div className="flex flex-col sm:flex-row gap-6 p-4 border border-gray-100 rounded-xl bg-gray-50/50">
                <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center shrink-0 border border-gray-200 p-2">
                  <img src={product.img} alt={product.name} className="max-h-full max-w-full" />
                </div>
                
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{product.name}</h3>
                    <p className="text-sm text-gray-500">Tamanho: 41 | Cor: Marrom</p>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-white">
                      <button onClick={() => handleQty(-1)} className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition-colors font-bold text-gray-600">-</button>
                      <span className="w-10 text-center text-sm font-semibold">{qty}</span>
                      <button onClick={() => handleQty(1)} className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition-colors font-bold text-gray-600">+</button>
                    </div>
                    
                    <p className="text-xl font-bold specialgothic text-[#DFAB00]">
                      R$ {subTotal.toFixed(2).replace('.', ',')}
                    </p>
                  </div>
                </div>
                
                <button className="text-red-400 hover:text-red-600 self-start sm:self-center bg-red-50 p-2 rounded-lg transition-colors">
                  <Trash2 size={20} />
                </button>
              </div>
            </section>

            {/* Pagamento Section */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <CreditCard size={24} className="text-[#DFAB00]" /> Informações de Pagamento
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <label className={`border-2 rounded-xl p-4 cursor-pointer flex flex-col items-center justify-center gap-2 transition-all ${method === 'pix' ? 'border-[#DFAB00] bg-yellow-50/30 text-[#E4AF00]' : 'border-gray-200 hover:border-[#DFAB00]'}`}>
                  <input type="radio" name="payment" value="pix" className="hidden" checked={method === 'pix'} onChange={(e) => setMethod(e.target.value)} />
                  <div className="w-8 h-8 bg-current rounded-full flex items-center justify-center text-white"><ShieldCheck size={18} /></div>
                  <span className="font-semibold text-gray-700">PIX (5% OFF)</span>
                </label>
                
                <label className={`border-2 rounded-xl p-4 cursor-pointer flex flex-col items-center justify-center gap-2 transition-all ${method === 'card' ? 'border-[#DFAB00] bg-yellow-50/30 text-[#E4AF00]' : 'border-gray-200 hover:border-[#DFAB00]'}`}>
                  <input type="radio" name="payment" value="card" className="hidden" checked={method === 'card'} onChange={(e) => setMethod(e.target.value)} />
                  <CreditCard size={32} />
                  <span className="font-semibold text-gray-700">Cartão de Crédito</span>
                </label>
                
                <label className={`border-2 rounded-xl p-4 cursor-pointer flex flex-col items-center justify-center gap-2 transition-all ${method === 'boleto' ? 'border-[#DFAB00] bg-yellow-50/30 text-[#E4AF00]' : 'border-gray-200 hover:border-[#DFAB00]'}`}>
                  <input type="radio" name="payment" value="boleto" className="hidden" checked={method === 'boleto'} onChange={(e) => setMethod(e.target.value)} />
                  <Banknote size={32} />
                  <span className="font-semibold text-gray-700">Boleto Bancário</span>
                </label>
              </div>

              {method === 'card' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome no Cartão</label>
                    <input type="text" className="w-full border-gray-300 rounded-lg shadow-sm focus:border-[#DFAB00] focus:ring focus:ring-yellow-200 p-3 outline-none border transition-shadow" placeholder="João da Silva" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Número do Cartão</label>
                    <input type="text" className="w-full border-gray-300 rounded-lg shadow-sm focus:border-[#DFAB00] focus:ring focus:ring-yellow-200 p-3 outline-none border transition-shadow" placeholder="0000 0000 0000 0000" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Validade (MM/AA)</label>
                      <input type="text" className="w-full border-gray-300 rounded-lg shadow-sm focus:border-[#DFAB00] focus:ring focus:ring-yellow-200 p-3 outline-none border transition-shadow" placeholder="12/30" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">CVV <HelpCircle size={14} className="inline text-gray-400" /></label>
                      <input type="text" className="w-full border-gray-300 rounded-lg shadow-sm focus:border-[#DFAB00] focus:ring focus:ring-yellow-200 p-3 outline-none border transition-shadow" placeholder="123" />
                    </div>
                  </div>
                </div>
              )}

              {method === 'pix' && (
                <div className="text-center p-6 bg-green-50 rounded-xl border border-green-200 text-green-700 animate-in fade-in">
                  <ShieldCheck size={48} className="mx-auto mb-2 text-green-500" />
                  <p className="font-bold mb-1">Pagamento via PIX Selecionado</p>
                  <p className="text-sm">O QR Code e a chave Copia e Cola serão gerados após clicar em Finalizar Compra. Você terá um desconto automático!</p>
                </div>
              )}

              {method === 'boleto' && (
                <div className="text-center p-6 bg-gray-50 rounded-xl border border-gray-200 text-gray-700 animate-in fade-in">
                  <Banknote size={48} className="mx-auto mb-2 text-gray-400" />
                  <p className="font-bold mb-1">Pagamento via Boleto Bancário</p>
                  <p className="text-sm">O boleto será gerado ao confirmar a compra. A compensação pode levar até 3 dias úteis após o pagamento.</p>
                </div>
              )}
            </section>
          </div>

          <div className="lg:col-span-1">
            <section className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6 pb-4 border-b border-gray-100 flex items-center justify-between">
                <span>Resumo</span>
                <span className="text-sm font-normal text-gray-500">{qty} iten(s)</span>
              </h2>
              
              <div className="space-y-4 text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-900">R$ {subTotal.toFixed(2).replace('.', ',')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Frete (Fixo)</span>
                  <span className="font-medium text-gray-900">R$ 15,00</span>
                </div>
                {method === 'pix' && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>Desconto PIX (5%)</span>
                    <span>- R$ {(subTotal * 0.05).toFixed(2).replace('.', ',')}</span>
                  </div>
                )}
              </div>
              
              <div className="border-t border-gray-200 mt-6 pt-6">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xl font-bold text-gray-900">Total</span>
                  <span className="text-3xl font-bold text-[#E4AF00] specialgothic">
                    R$ {(method === 'pix' ? total - (subTotal * 0.05) : total).toFixed(2).replace('.', ',')}
                  </span>
                </div>
                
                <button 
                  className="w-full bg-[#E4AF00] hover:bg-[#c09400] hover:shadow-xl hover:shadow-[#DFAB00]/40 text-white font-bold text-lg uppercase py-4 rounded-xl transition-all duration-300 transform scale-100 active:scale-95"
                  onClick={() => alert(`Compra finalizada com sucesso via ${method.toUpperCase()}! Verifique seu email.`)}
                >
                  Confirmar Pagamento
                </button>
                
                <p className="text-xs text-center text-gray-400 mt-4 flex items-center justify-center gap-1">
                  <ShieldCheck size={14} /> Ambiente 100% Seguro e Criptografado
                </p>
              </div>
            </section>
          </div>
          
        </div>
      </main>

      <Footer />
    </div>
  );
}
