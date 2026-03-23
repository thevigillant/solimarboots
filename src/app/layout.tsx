import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Solimar Boots",
  description: "Solimar Boots - Botas e Calçados incríveis para você",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" className={`${quicksand.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/assets/favicon/sbfav.png" />
        <link
          href="https://fonts.googleapis.com/css2?family=Pathway+Gothic+One&display=swap"
          rel="stylesheet"
        />
        <style>{`.specialgothic { font-family: 'Pathway Gothic One', sans-serif; }`}</style>
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-[#fcfcfc] text-[#171717]">
        {children}
      </body>
    </html>
  );
}
