import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ImagemProduto from "@/components/ImagemProduto";
import MedidorPe from "@/components/MedidorPe";
import { buscarProduto, categorias, produtos, reais } from "@/lib/catalogo";
import EscolherNumero from "./EscolherNumero";

export const dynamicParams = false;
export const generateStaticParams = () => produtos.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/produtos/[slug]">): Promise<Metadata> {
  const p = buscarProduto((await params).slug);
  return p ? { title: p.nome, description: p.descricao } : {};
}

export default async function PaginaProduto({ params }: PageProps<"/produtos/[slug]">) {
  const p = buscarProduto((await params).slug);
  if (!p) notFound();
  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-8">
      <Link href={`/produtos?tipo=${p.categoria}`} className="ligacao inline-block py-2">{categorias[p.categoria]}</Link>
      <div className="mt-4 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="self-start">
          <ImagemProduto produto={p} sizes="(min-width: 1024px) 55vw, 100vw" preload />
        </div>
        <div>
          <h1 className="text-4xl sm:text-5xl">{p.nome}</h1>
          <p className="mt-4 text-2xl font-semibold">{reais(p.precoCentavos)}</p>
          <p className="mt-4 max-w-md">{p.descricao}</p>
          <p className="mt-2">Cor: {p.cor.toLowerCase()}</p>
          <EscolherNumero slug={p.slug} numeros={p.numeros} esgotados={p.esgotados ?? []} />
          <p className="mt-6 max-w-md text-cafe-medio">O prazo e o frete são confirmados no WhatsApp antes do pagamento.</p>
          <details className="mt-8 border-t border-linha pt-4">
            <summary className="cursor-pointer py-1 font-semibold">Não sei meu número</summary>
            <div className="mt-3"><MedidorPe /></div>
          </details>
        </div>
      </div>
    </div>
  );
}
