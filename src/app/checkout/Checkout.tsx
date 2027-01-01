"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import CarrinhoVazio from "@/components/CarrinhoVazio";
import { linkWhatsApp } from "@/config/loja";
import { esvaziar, useCarrinho } from "@/lib/carrinho";
import { reais } from "@/lib/catalogo";
import { mensagemWhatsApp, type Erros, type Pedido } from "@/lib/pedido";

const inicial = {
  nome: "", telefone: "", cep: "", rua: "", numero: "", complemento: "", bairro: "", cidade: "", uf: "",
};
type Campos = typeof inicial;

const SEM_CONEXAO = "Não foi possível enviar. Confira sua internet e tente de novo.";

export default function Checkout() {
  const { pronto, itens, linhas, subtotalCentavos } = useCarrinho();
  const [campos, setCampos] = useState<Campos>(inicial);
  const [pagamento, setPagamento] = useState("pix");
  const [observacao, setObservacao] = useState("");
  const [erros, setErros] = useState<Erros>({});
  const [enviando, setEnviando] = useState(false);
  const [concluido, setConcluido] = useState<Pedido | null>(null);
  const formulario = useRef<HTMLFormElement>(null);
  /** A chave só muda quando o conteúdo muda: reenviar após uma falha não duplica o pedido. */
  const tentativa = useRef({ conteudo: "", chave: "" });
  const cepBuscado = useRef("");
  /** O que o CEP preencheu por último, para não apagar o que a pessoa digitou. */
  const peloCep = useRef({ rua: "", bairro: "", cidade: "", uf: "" });

  /** Leva o foco ao primeiro erro só depois de enviar, não enquanto a pessoa corrige. */
  const focarErro = useRef(false);

  useEffect(() => {
    if (focarErro.current) {
      focarErro.current = false;
      formulario.current?.querySelector<HTMLElement>('[aria-invalid="true"], [role="alert"]')?.focus();
    }
  }, [erros]);

  if (concluido) return <Concluido pedido={concluido} />;

  const titulo = <h1 className="text-4xl sm:text-5xl">Finalizar pedido</h1>;
  if (!pronto) return <>{titulo}<div className="min-h-96" /></>;
  if (itens.length === 0) return <>{titulo}<CarrinhoVazio /></>;

  const mostrarErros = (novos: Erros) => {
    focarErro.current = true;
    setErros(novos);
  };
  const mudar = (nome: keyof Campos, valor: string) => {
    setCampos((c) => ({ ...c, [nome]: valor }));
    setErros((e) => Object.fromEntries(Object.entries(e).filter(([chave]) => chave !== nome)));
    if (nome === "cep") buscarCep(valor.replace(/\D/g, ""));
  };

  /** Preenche o endereço pelo CEP. Se falhar, a pessoa digita normalmente. */
  async function buscarCep(cep: string) {
    if (cep === cepBuscado.current) return;
    cepBuscado.current = cep;
    if (cep.length !== 8) return;
    try {
      const r = await fetch(`https://viacep.com.br/ws/${cep}/json/`, { signal: AbortSignal.timeout(6000) });
      const d = await r.json();
      if (d.erro || cepBuscado.current !== cep) return;
      const anterior = peloCep.current;
      const novo = { rua: d.logradouro ?? "", bairro: d.bairro ?? "", cidade: d.localidade ?? "", uf: d.uf ?? "" };
      peloCep.current = novo;
      const escolher = (c: Campos, nome: keyof typeof novo) =>
        c[nome] === "" || c[nome] === anterior[nome] ? novo[nome] : c[nome];
      setCampos((c) => ({
        ...c,
        rua: escolher(c, "rua"),
        bairro: escolher(c, "bairro"),
        cidade: escolher(c, "cidade"),
        uf: escolher(c, "uf"),
      }));
      setErros((e) => Object.fromEntries(Object.entries(e).filter(([nome]) => !novo[nome as keyof typeof novo])));
    } catch {}
  }

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (enviando) return;
    setEnviando(true);
    const dados = { cliente: campos, itens, pagamento, observacao };
    const conteudo = JSON.stringify(dados);
    if (tentativa.current.conteudo !== conteudo) {
      const aleatorio = crypto.getRandomValues(new Uint8Array(16));
      tentativa.current = { conteudo, chave: Array.from(aleatorio, (b) => b.toString(16).padStart(2, "0")).join("") };
    }
    try {
      const r = await fetch("/api/pedidos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...dados, chave: tentativa.current.chave }),
      });
      const resposta = await r.json();
      if (r.ok) {
        setConcluido(resposta.pedido);
        esvaziar();
        window.scrollTo(0, 0);
      } else {
        mostrarErros(resposta.erros ?? { geral: SEM_CONEXAO });
      }
    } catch {
      mostrarErros({ geral: SEM_CONEXAO });
    } finally {
      setEnviando(false);
    }
  }

  const campo = (nome: keyof Campos, rotulo: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}, largura = "") => (
    <div className={largura}>
      <label htmlFor={nome} className="mb-1 block font-semibold">{rotulo}</label>
      <input
        id={nome}
        name={nome}
        value={campos[nome]}
        onChange={(e) => mudar(nome, e.target.value)}
        aria-invalid={erros[nome] ? true : undefined}
        aria-describedby={erros[nome] ? `${nome}-erro` : undefined}
        className="campo"
        {...extra}
      />
      {erros[nome] && <p id={`${nome}-erro`} className="mt-1 text-barro">{erros[nome]}</p>}
    </div>
  );
  const geral = erros.geral ?? erros.itens ?? erros.chave ?? erros.pagamento;

  return (
    <>
      {titulo}
      <form ref={formulario} onSubmit={enviar} noValidate className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div className="space-y-10">
          <fieldset className="grid gap-4 sm:grid-cols-2">
            <legend className="mb-4 text-2xl font-semibold">Seus dados</legend>
            {campo("nome", "Nome completo", { autoComplete: "name" })}
            {campo("telefone", "WhatsApp com DDD", { type: "tel", autoComplete: "tel-national" })}
          </fieldset>
          <fieldset className="grid grid-cols-2 gap-4 sm:grid-cols-6">
            <legend className="mb-4 text-2xl font-semibold">Entrega</legend>
            {campo("cep", "CEP", { inputMode: "numeric", autoComplete: "postal-code", maxLength: 9 }, "col-span-2 sm:col-span-2")}
            {campo("rua", "Rua", { autoComplete: "address-line1" }, "col-span-2 sm:col-span-4")}
            {campo("numero", "Número", {}, "sm:col-span-2")}
            {campo("complemento", "Complemento", { placeholder: "Opcional" }, "sm:col-span-4")}
            {campo("bairro", "Bairro", { autoComplete: "address-level3" }, "col-span-2")}
            {campo("cidade", "Cidade", { autoComplete: "address-level2" }, "sm:col-span-3")}
            {campo("uf", "UF", { autoComplete: "address-level1", maxLength: 2 }, "sm:col-span-1")}
          </fieldset>
          <fieldset>
            <legend className="text-2xl font-semibold">Como prefere pagar?</legend>
            <p className="mt-1">Nada é cobrado agora. A gente envia a cobrança no WhatsApp depois de confirmar prazo e frete.</p>
            <div className="mt-4 flex gap-8">
              {[["pix", "Pix"], ["cartao", "Cartão"]].map(([valor, nome]) => (
                <label key={valor} className="flex cursor-pointer items-center gap-3 py-2 font-semibold">
                  <input type="radio" name="pagamento" value={valor} checked={pagamento === valor} onChange={() => setPagamento(valor)} className="h-5 w-5 accent-cafe" />
                  {nome}
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="observacao" className="mb-1 block font-semibold">Observação (opcional)</label>
            <textarea id="observacao" rows={3} maxLength={500} value={observacao} onChange={(e) => setObservacao(e.target.value)} className="campo" />
          </div>
        </div>

        <aside className="self-start bg-nuvem p-6 sm:p-8 lg:sticky lg:top-24">
          <h2 className="text-2xl">Resumo</h2>
          <ul className="mt-5 space-y-3">
            {linhas.map(({ produto: p, numero, quantidade }) => (
              <li key={`${p.slug}-${numero}`} className="flex justify-between gap-4">
                <span>{quantidade}x {p.nome}, nº {numero}</span>
                <span className="whitespace-nowrap">{reais(p.precoCentavos * quantidade)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 space-y-2 border-t border-linha pt-5">
            <p className="flex justify-between"><span>Frete</span><span>A combinar</span></p>
            <p className="flex justify-between text-xl font-semibold"><span>Total das botas</span><span>{reais(subtotalCentavos)}</span></p>
          </div>
          {geral && <p role="alert" tabIndex={-1} className="mt-5 font-semibold text-barro">{geral}</p>}
          <button type="submit" disabled={enviando} className="botao mt-6 w-full">{enviando ? "Fazendo pedido…" : "Fazer pedido"}</button>
          <p className="mt-4 text-base">Usamos seus dados só para atender este pedido. <Link href="/privacidade" className="ligacao">Privacidade</Link></p>
        </aside>
      </form>
    </>
  );
}

function Concluido({ pedido }: { pedido: Pedido }) {
  const titulo = useRef<HTMLHeadingElement>(null);
  useEffect(() => titulo.current?.focus(), []);
  return (
    <div className="max-w-2xl">
      <h1 ref={titulo} tabIndex={-1} className="text-4xl outline-none sm:text-5xl">Falta enviar o pedido no WhatsApp</h1>
      <p className="mt-6 text-xl">Seu pedido é o <strong className="whitespace-nowrap">{pedido.codigo}</strong>. Envie a mensagem pronta para confirmarmos prazo, frete e pagamento. Nada foi cobrado.</p>
      <a href={linkWhatsApp(mensagemWhatsApp(pedido))} target="_blank" rel="noopener noreferrer" className="botao mt-8">Enviar pedido no WhatsApp</a>
      <ul className="mt-10 space-y-2 border-y border-linha py-5">
        {pedido.itens.map((i) => (
          <li key={`${i.slug}-${i.numero}`} className="flex justify-between gap-4">
            <span>{i.quantidade}x {i.nome}, nº {i.numero}</span>
            <span>{reais(i.precoCentavos * i.quantidade)}</span>
          </li>
        ))}
        <li className="flex justify-between pt-2 font-semibold"><span>Total das botas</span><span>{reais(pedido.subtotalCentavos)}</span></li>
      </ul>
    </div>
  );
}
