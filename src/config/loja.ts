/** Dados da loja. Tudo o que muda quando a loja abrir de verdade começa aqui. */
export const loja = {
  nome: "Solimar Boots",
  /**
   * true: produtos e preços são de exemplo. O site avisa o visitante, fica fora
   * do Google e marca cada pedido como teste. Mude para false ao abrir a loja.
   */
  demonstracao: true,
  /** Só números, com 55 e DDD. É para cá que os pedidos são enviados. */
  whatsapp: "5534991913336",
  whatsappExibicao: "(34) 99191-3336",
  email: "solimarboots@gmail.com",
  instagram: "https://www.instagram.com/solimarboots/",
};

export function linkWhatsApp(texto: string) {
  return `https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(texto)}`;
}
