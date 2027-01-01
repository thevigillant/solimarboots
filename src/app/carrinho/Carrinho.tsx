"use client";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import CarrinhoVazio from "@/components/CarrinhoVazio";
import ImagemProduto from "@/components/ImagemProduto";
import { mudarQuantidade, remover, useCarrinho } from "@/lib/carrinho";
import { reais } from "@/lib/catalogo";
import { MAX_POR_ITEM } from "@/lib/pedido";

const passo = "grid h-11 w-11 place-items-center disabled:opacity-35";

export default function Carrinho() {
  const { pronto, linhas, subtotalCentavos } = useCarrinho();
  if (!pronto) return <div className="min-h-80" />;
  if (linhas.length === 0) return <CarrinhoVazio />;
  return (
    <>
      <ul className="mt-8 divide-y divide-linha border-y border-linha">
        {linhas.map(({ produto: p, numero, quantidade }) => {
          const nome = `${p.nome}, número ${numero}`;
          return (
            <li key={`${p.slug}-${numero}`} className="grid grid-cols-[6rem_1fr] gap-4 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <ImagemProduto produto={p} sizes="128px" />
              <div className="flex flex-col justify-between gap-3">
                <div className="sm:flex sm:justify-between sm:gap-4">
                  <div>
                    <Link href={`/produtos/${p.slug}`} className="text-lg font-semibold hover:underline">{p.nome}</Link>
                    <p className="text-cafe-medio">{p.cor}, número {numero}</p>
                  </div>
                  <p className="font-semibold">{reais(p.precoCentavos * quantidade)}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center rounded-md border-[1.5px] border-[#948874]">
                    <button type="button" className={passo} disabled={quantidade <= 1} aria-label={`Tirar um par: ${nome}`} onClick={() => mudarQuantidade(p.slug, numero, quantidade - 1)}>
                      <Minus size={18} aria-hidden />
                    </button>
                    <span className="w-8 text-center font-semibold" aria-live="polite">{quantidade}</span>
                    <button type="button" className={passo} disabled={quantidade >= MAX_POR_ITEM} aria-label={`Pôr mais um par: ${nome}`} onClick={() => mudarQuantidade(p.slug, numero, quantidade + 1)}>
                      <Plus size={18} aria-hidden />
                    </button>
                  </div>
                  <button type="button" className="ligacao py-2" aria-label={`Remover ${nome}`} onClick={() => remover(p.slug, numero)}>Remover</button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-2xl font-semibold">Total: {reais(subtotalCentavos)}</p>
          <p className="text-cafe-medio">O frete é combinado no WhatsApp.</p>
        </div>
        <Link href="/checkout" className="botao">Continuar</Link>
      </div>
    </>
  );
}
