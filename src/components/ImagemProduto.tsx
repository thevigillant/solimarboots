import Image from "next/image";
import type { Produto } from "@/lib/catalogo";

/** Mostra a foto do produto ou, enquanto não existe foto, o desenho da botina. */
export default function ImagemProduto({ produto, sizes, preload }: { produto: Produto; sizes: string; preload?: boolean }) {
  const { imagem, nome, cor } = produto;
  return (
    <div className="relative aspect-square overflow-hidden bg-nuvem">
      {imagem.tipo === "foto" ? (
        <Image
          src={imagem.src}
          alt={`${nome}, cor ${cor.toLowerCase()}`}
          fill
          sizes={sizes}
          preload={preload}
          style={{ objectPosition: imagem.foco }}
          className={imagem.inteira ? "object-contain p-[8%] mix-blend-multiply" : "object-cover"}
        />
      ) : (
        <DesenhoBotina cor={imagem.cor} titulo={`Desenho: ${nome}, cor ${cor.toLowerCase()}`} />
      )}
    </div>
  );
}

function DesenhoBotina({ cor, titulo }: { cor: string; titulo: string }) {
  const ponto = { fill: "none", stroke: "#fff", strokeOpacity: 0.75, strokeWidth: 2, strokeDasharray: "6 4" };
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label={titulo} className="absolute inset-0 h-full w-full">
      <path d="M104 92q-12-34 8-34t12 34" fill="none" stroke="#3a2700" strokeWidth="9" />
      <path d="M92 90Q150 104 212 88C214 140 222 172 250 190C292 210 338 222 346 262Q350 284 344 296H84C80 250 98 200 92 90Z" fill={cor} />
      <path d="M128 97Q152 100 180 95C180 140 172 180 154 204C136 180 126 140 128 97Z" fill="#2b2118" />
      <path d="M137 99Q140 150 154 190M146 100Q148 150 154 190M155 100V190M164 99Q161 150 154 190M172 98Q168 150 154 190" stroke="#fff" strokeOpacity=".25" strokeWidth="1.5" fill="none" />
      <path d="M120 99C118 145 130 188 154 216C178 188 189 145 188 95" {...ponto} />
      <path d="M90 236C130 240 190 232 232 186" {...ponto} />
      <path d="M90 246C140 250 200 240 241 194" {...ponto} />
      <path d="M80 294H349Q354 310 342 314H190L182 306H156V334H82Q76 314 80 294Z" fill="#3a2700" />
      <path d="M88 302H342" {...ponto} />
    </svg>
  );
}
