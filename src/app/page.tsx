import Image from "next/image";
import Link from "next/link";
import CartaoProduto from "@/components/CartaoProduto";
import MedidorPe from "@/components/MedidorPe";
import Pesponto from "@/components/Pesponto";
import { produtos } from "@/lib/catalogo";

const passos = [
  ["Escolha a bota e o número", "Cada modelo mostra os números que fazemos. Na dúvida, use o medidor desta página."],
  ["Envie o pedido pelo WhatsApp", "O site monta a mensagem com tudo o que você escolheu. É só enviar."],
  ["Combine pagamento e entrega", "Confirmamos o prazo e o frete antes de você pagar qualquer valor."],
];

export default function Home() {
  return (
    <>
      <section className="bg-ouro">
        <div className="mx-auto grid max-w-7xl items-center gap-x-8 px-4 pt-8 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:pt-10">
          <div className="lg:pb-16">
            <h1 className="text-[2.5rem] sm:text-6xl xl:text-7xl"><span className="block">O pai monta.</span> <span className="block">A mãe costura.</span> <span className="block">Você calça.</span></h1>
            <p className="mt-6 max-w-md text-xl leading-snug">Botas e botinas feitas em família. Escolha o modelo e o seu número e peça pelo WhatsApp.</p>
            <Link href="/produtos" className="botao mt-8">Ver os modelos</Link>
          </div>
          <Image
            src="/assets/images/destaque-recorte.png"
            alt="Bota texana marrom com escorpião bordado em dourado"
            width={789}
            height={895}
            preload
            sizes="(min-width: 1024px) 40vw, 80vw"
            className="relative z-10 mx-auto mt-8 -mb-10 w-4/5 max-w-sm sm:-mb-24 lg:mt-0 lg:w-full lg:max-w-lg"
          />
        </div>
      </section>
      <Pesponto />

      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-8 sm:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl">Para começar a escolher</h2>
          <Link href="/produtos" className="ligacao">Ver todos os modelos</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {produtos.filter((p) => p.destaque).map((p) => <CartaoProduto key={p.slug} produto={p} />)}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 pt-24 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-3xl sm:text-4xl">Como comprar</h2>
          <ol className="mt-8 space-y-7">
            {passos.map(([titulo, texto], i) => (
              <li key={titulo} className="flex gap-5">
                <span aria-hidden className="w-8 shrink-0 font-display text-3xl leading-none">{i + 1}</span>
                <div>
                  <h3 className="text-xl leading-tight font-semibold">{titulo}</h3>
                  <p className="mt-1 max-w-md">{texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="self-start bg-nuvem p-6 sm:p-10">
          <h2 className="mb-4 text-2xl sm:text-3xl">Descubra seu número</h2>
          <MedidorPe />
        </div>
      </section>
    </>
  );
}
