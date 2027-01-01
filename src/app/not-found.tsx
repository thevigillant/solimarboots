import Link from "next/link";

export default function NaoEncontrada() {
  return (
    <div className="mx-auto max-w-2xl px-4 pt-16 sm:px-8">
      <h1 className="text-4xl sm:text-5xl">Não achamos essa página</h1>
      <p className="mt-4">O modelo pode ter saído do catálogo ou o endereço está errado.</p>
      <Link href="/produtos" className="botao mt-8">Ver os modelos</Link>
    </div>
  );
}
