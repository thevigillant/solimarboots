import type { Metadata } from "next";
import Carrinho from "./Carrinho";

export const metadata: Metadata = { title: "Carrinho" };

export default function PaginaCarrinho() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-12 sm:px-8">
      <h1 className="text-4xl sm:text-5xl">Carrinho</h1>
      <Carrinho />
    </div>
  );
}
