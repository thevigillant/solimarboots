import Link from "next/link";
import { reais, type Produto } from "@/lib/catalogo";
import ImagemProduto from "./ImagemProduto";

export default function CartaoProduto({ produto: p }: { produto: Produto }) {
  return (
    <Link href={`/produtos/${p.slug}`} className="group block">
      <ImagemProduto produto={p} sizes="(min-width: 1024px) 30vw, 50vw" />
      <div className="mt-3 sm:flex sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="text-lg leading-snug font-semibold underline-offset-4 group-hover:underline">{p.nome}</h3>
        <p className="whitespace-nowrap">{reais(p.precoCentavos)}</p>
      </div>
      <p className="text-cafe-medio">{p.cor}, do {p.numeros[0]} ao {p.numeros.at(-1)}</p>
    </Link>
  );
}
