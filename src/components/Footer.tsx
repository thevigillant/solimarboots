import Link from "next/link";
import { linkWhatsApp, loja } from "@/config/loja";

export default function Footer() {
  return (
    <footer className="mt-24 bg-cafe text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-3 sm:px-8">
        <div>
          <p className="font-display text-xl">{loja.nome}</p>
          <p className="mt-3 max-w-xs text-white/80">Botas e botinas feitas em família.</p>
        </div>
        <ul className="space-y-2">
          <li><a className="hover:underline" href={linkWhatsApp("Olá! Vim pelo site da Solimar Boots.")}>WhatsApp {loja.whatsappExibicao}</a></li>
          <li><a className="hover:underline" href={`mailto:${loja.email}`}>{loja.email}</a></li>
          <li><a className="hover:underline" href={loja.instagram}>Instagram</a></li>
        </ul>
        <ul className="space-y-2">
          <li><Link className="hover:underline" href="/produtos">Modelos</Link></li>
          <li><Link className="hover:underline" href="/trocas">Trocas e devoluções</Link></li>
          <li><Link className="hover:underline" href="/privacidade">Privacidade</Link></li>
        </ul>
      </div>
    </footer>
  );
}
