import type { Metadata } from "next";
import Checkout from "./Checkout";

export const metadata: Metadata = { title: "Finalizar pedido" };

export default function PaginaCheckout() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-8">
      <Checkout />
    </div>
  );
}
