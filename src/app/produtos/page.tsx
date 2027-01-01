import type { Metadata } from "next";
import Link from "next/link";
import CartaoProduto from "@/components/CartaoProduto";
import { categorias, produtos, type Categoria } from "@/lib/catalogo";

export const metadata: Metadata = { title: "Modelos" };

export default async function Produtos({ searchParams }: PageProps<"/produtos">) {
  const { tipo } = await searchParams;
  const ativa = typeof tipo === "string" && Object.hasOwn(categorias, tipo) ? (tipo as Categoria) : null;
  const filtros: [Categoria | null, string][] = [[null, "Todos"], ...(Object.entries(categorias) as [Categoria, string][])];
  return (
    <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-8">
      <h1 className="text-4xl sm:text-5xl">{ativa ? categorias[ativa] : "Todos os modelos"}</h1>
      <nav aria-label="Tipo de calçado" className="mt-6 flex flex-wrap gap-x-6">
        {filtros.map(([chave, nome]) => (
          <Link
            key={nome}
            href={chave ? `/produtos?tipo=${chave}` : "/produtos"}
            aria-current={chave === ativa ? "page" : undefined}
            className="border-b-4 border-transparent py-2 font-semibold hover:border-linha aria-[current]:border-ouro"
          >
            {nome}
          </Link>
        ))}
      </nav>
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
        {produtos.filter((p) => !ativa || p.categoria === ativa).map((p) => <CartaoProduto key={p.slug} produto={p} />)}
      </div>
    </div>
  );
}
