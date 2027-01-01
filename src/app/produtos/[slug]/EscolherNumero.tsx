"use client";
import Link from "next/link";
import { useState } from "react";
import { adicionar } from "@/lib/carrinho";

export default function EscolherNumero({ slug, numeros, esgotados }: { slug: string; numeros: number[]; esgotados: number[] }) {
  const [numero, setNumero] = useState<number | null>(null);
  const [aviso, setAviso] = useState<"falta" | "adicionado" | null>(null);

  return (
    <form
      className="mt-8"
      onSubmit={(e) => {
        e.preventDefault();
        if (numero === null) return setAviso("falta");
        adicionar(slug, numero);
        setAviso("adicionado");
      }}
    >
      <fieldset>
        <legend className="font-semibold">Número</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {numeros.map((n) => (
            <label key={n} className="relative">
              <input
                type="radio"
                name="numero"
                value={n}
                checked={numero === n}
                disabled={esgotados.includes(n)}
                onChange={() => { setNumero(n); setAviso(null); }}
                className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
              />
              <span className="grid h-12 w-12 place-items-center rounded-md border-[1.5px] border-[#948874] font-semibold peer-checked:border-cafe peer-checked:bg-cafe peer-checked:text-white peer-hover:border-cafe peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-disabled:border-linha peer-disabled:text-[#948874] peer-disabled:line-through">
                {n}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <button type="submit" className="botao mt-6 w-full sm:w-auto">Adicionar ao carrinho</button>
      <p role="status" className="mt-3 min-h-7">
        {aviso === "falta" && <span className="font-semibold text-barro">Escolha um número para continuar.</span>}
        {aviso === "adicionado" && <>Número {numero} no carrinho. <Link href="/carrinho" className="ligacao">Ver carrinho</Link></>}
      </p>
    </form>
  );
}
