"use client";
import { useId, useState } from "react";
import { numeroPelaMedida } from "@/lib/numeracao";

export default function MedidorPe() {
  const id = useId();
  const [medida, setMedida] = useState("");
  const numero = numeroPelaMedida(Number.parseFloat(medida.replace(",", ".")));
  return (
    <div>
      <p>Apoie o calcanhar na parede, marque no chão a ponta do dedo maior e meça a distância.</p>
      <label htmlFor={id} className="mt-4 block font-semibold">Comprimento do pé, em centímetros</label>
      <input id={id} inputMode="decimal" placeholder="26,5" value={medida} onChange={(e) => setMedida(e.target.value)} className="campo mt-1 max-w-32" />
      <p aria-live="polite" className="mt-3 min-h-7">
        {numero ? (
          <>Seu número deve ser o <strong>{numero}</strong>. Confirme com a gente no WhatsApp, porque a fôrma muda de um modelo para outro.</>
        ) : medida.length >= 2 ? (
          "Escreva uma medida entre 20 e 32 centímetros."
        ) : null}
      </p>
    </div>
  );
}
