import type { Metadata } from "next";
import { loja } from "@/config/loja";

export const metadata: Metadata = { title: "Privacidade" };

export default function Privacidade() {
  return (
    <article className="mx-auto max-w-2xl space-y-5 px-4 pt-12 sm:px-8">
      <h1 className="text-4xl sm:text-5xl">Privacidade</h1>
      <h2 className="pt-4 text-2xl">O que pedimos</h2>
      <p>Nome, telefone e endereço de entrega, só quando você faz um pedido. Usamos esses dados para confirmar, cobrar e entregar a compra.</p>
      <h2 className="pt-4 text-2xl">Quem mais recebe</h2>
      <p>O CEP é consultado no serviço ViaCEP para preencher o endereço. A mensagem do pedido passa pelo WhatsApp. O endereço também é informado a quem faz a entrega.</p>
      <h2 className="pt-4 text-2xl">Por quanto tempo guardamos</h2>
      <p>O pedido, com nome, telefone e endereço, fica nos registros da loja e na conversa do WhatsApp. Guardamos pelo tempo necessário para entregar, atender trocas e garantia e cumprir obrigações fiscais. Depois disso, apagamos.</p>
      <h2 className="pt-4 text-2xl">O que fica no seu aparelho</h2>
      <p>O carrinho fica guardado no seu navegador. O site não usa cookies de propaganda.</p>
      <h2 className="pt-4 text-2xl">Seus direitos</h2>
      <p>Para ver, corrigir ou apagar seus dados, escreva para <a className="ligacao" href={`mailto:${loja.email}`}>{loja.email}</a>.</p>
    </article>
  );
}
