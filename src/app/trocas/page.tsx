import type { Metadata } from "next";
import { linkWhatsApp } from "@/config/loja";

export const metadata: Metadata = { title: "Trocas e devoluções" };

export default function Trocas() {
  return (
    <article className="mx-auto max-w-2xl space-y-5 px-4 pt-12 sm:px-8">
      <h1 className="text-4xl sm:text-5xl">Trocas e devoluções</h1>
      <h2 className="pt-4 text-2xl">Desistiu da compra</h2>
      <p>Em compras pela internet, você pode desistir em até 7 dias depois de receber o par, sem precisar explicar o motivo. Devolvemos o valor pago, incluindo o frete, como prevê o artigo 49 do Código de Defesa do Consumidor.</p>
      <h2 className="pt-4 text-2xl">O número não serviu</h2>
      <p>Chame a gente no WhatsApp antes de usar a bota na rua. Experimente dentro de casa, em piso limpo, para o solado não marcar.</p>
      <h2 className="pt-4 text-2xl">Veio com defeito</h2>
      <p>Mande fotos pelo WhatsApp com o código do pedido. Você tem até 90 dias depois do recebimento para reclamar de um defeito aparente, e o mesmo prazo a partir do dia em que um defeito escondido aparecer.</p>
      <a href={linkWhatsApp("Olá! Quero falar sobre uma troca ou devolução.")} className="botao">Falar no WhatsApp</a>
    </article>
  );
}
