"use client";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCarrinho } from "@/lib/carrinho";

export default function Navbar() {
  const { pares } = useCarrinho();
  return (
    <header className="sticky top-0 z-50 bg-ouro">
      <nav aria-label="Principal" className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/assets/images/navbotas.png" alt="" width={48} height={48} />
          <span className="font-display text-base leading-none sm:text-xl">Solimar Boots</span>
        </Link>
        <div className="flex items-center gap-4 font-semibold sm:gap-8">
          <Link href="/produtos" className="py-3 underline-offset-4 hover:underline">
            Modelos
          </Link>
          <Link
            href="/carrinho"
            className="flex items-center gap-2 py-3 underline-offset-4 hover:underline"
            aria-label={`Carrinho, ${pares} ${pares === 1 ? "par" : "pares"}`}
          >
            <ShoppingBag size={22} aria-hidden />
            <span className="hidden sm:inline">Carrinho</span>
            {pares > 0 && (
              <span className="grid h-6 min-w-6 place-items-center rounded-full bg-cafe px-1.5 text-sm text-white">{pares}</span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
}
