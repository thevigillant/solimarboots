import Link from "next/link";

export default function CarrinhoVazio() {
  return (
    <div className="mt-8">
      <p>Seu carrinho está vazio. Escolha um modelo e o seu número para começar.</p>
      <Link href="/produtos" className="botao mt-6">Ver os modelos</Link>
    </div>
  );
}
