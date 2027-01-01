import type { Metadata } from "next";
import { Special_Gothic, Special_Gothic_Expanded_One } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { loja } from "@/config/loja";
import "./globals.css";

const textoFonte = Special_Gothic({ variable: "--font-texto", subsets: ["latin"] });
const tituloFonte = Special_Gothic_Expanded_One({ variable: "--font-titulo", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: { default: `${loja.nome}: botas e botinas feitas em família`, template: `%s | ${loja.nome}` },
  description: "Botas e botinas montadas e costuradas em família. Escolha o modelo e o número e peça pelo WhatsApp.",
  icons: { icon: "/assets/favicon/sbfav.png" },
  robots: loja.demonstracao ? { index: false, follow: false } : undefined,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${textoFonte.variable} ${tituloFonte.variable}`}>
      <body className="flex min-h-screen flex-col font-sans text-[1.0625rem] leading-relaxed antialiased">
        {loja.demonstracao && (
          <p className="bg-cafe px-4 py-2 text-center text-sm text-white">
            Loja em construção: modelos, fotos e preços são de exemplo e ainda não estão à venda.
          </p>
        )}
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
