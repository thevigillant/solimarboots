import { buscarProduto, numeroDisponivel, reais } from "./catalogo.ts";

export const MAX_POR_ITEM = 10;
const MAX_LINHAS = 20;

export type ItemCarrinho = { slug: string; numero: number; quantidade: number };

export type Cliente = {
  nome: string;
  telefone: string;
  cep: string;
  rua: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  uf: string;
};

export type Pagamento = "pix" | "cartao";

export type ItemPedido = ItemCarrinho & { nome: string; cor: string; precoCentavos: number };

export type Pedido = {
  codigo: string;
  /** Gerada pelo navegador: reenviar o mesmo pedido não cria outro. */
  chave: string;
  criadoEm: string;
  teste: boolean;
  cliente: Cliente;
  itens: ItemPedido[];
  subtotalCentavos: number;
  pagamento: Pagamento;
  observacao: string;
};

export type Erros = Record<string, string>;

export type DadosPedido = Pick<Pedido, "chave" | "cliente" | "itens" | "subtotalCentavos" | "pagamento" | "observacao">;

const UFS = "AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(" ");

const objeto = (v: unknown): Record<string, unknown> =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {};
/** Uma linha só, para ninguém forjar campos na mensagem do WhatsApp. */
const texto = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";
const digitos = (v: unknown) => (typeof v === "string" ? v.replace(/\D/g, "") : "");

/**
 * Confere o que veio do navegador. Nome e preço saem sempre do catálogo, nunca
 * do que foi enviado, para ninguém alterar o valor de uma bota.
 */
export function validarPedido(
  entrada: unknown,
): { ok: true; dados: DadosPedido } | { ok: false; erros: Erros } {
  const e = objeto(entrada);
  const c = objeto(e.cliente);
  const erros: Erros = {};

  const cliente: Cliente = {
    nome: texto(c.nome, 100),
    telefone: digitos(c.telefone).replace(/^55(?=\d{10,11}$)/, ""),
    cep: digitos(c.cep),
    rua: texto(c.rua, 120),
    numero: texto(c.numero, 15),
    complemento: texto(c.complemento, 80),
    bairro: texto(c.bairro, 80),
    cidade: texto(c.cidade, 80),
    uf: texto(c.uf, 2).toUpperCase(),
  };

  if (cliente.nome.length < 3) erros.nome = "Escreva seu nome completo.";
  if (!/^[1-9]\d{9,10}$/.test(cliente.telefone)) erros.telefone = "Escreva o telefone com DDD, como (34) 99999-9999.";
  if (cliente.cep.length !== 8) erros.cep = "O CEP tem 8 números.";
  if (!cliente.rua) erros.rua = "Escreva o nome da rua.";
  if (!cliente.numero) erros.numero = "Escreva o número, ou S/N se não tiver.";
  if (!cliente.bairro) erros.bairro = "Escreva o bairro.";
  if (!cliente.cidade) erros.cidade = "Escreva a cidade.";
  if (!UFS.includes(cliente.uf)) erros.uf = "Escolha o estado.";

  const pagamento = e.pagamento;
  if (pagamento !== "pix" && pagamento !== "cartao") erros.pagamento = "Escolha como prefere pagar.";

  const chave = texto(e.chave, 64);
  if (!/^[\w-]{16,64}$/.test(chave)) erros.chave = "Recarregue a página e tente de novo.";

  const itens: ItemPedido[] = [];
  const linhas = Array.isArray(e.itens) ? e.itens : [];
  if (linhas.length === 0) erros.itens = "Seu carrinho está vazio.";
  if (linhas.length > MAX_LINHAS) erros.itens = "São itens demais para um pedido só. Fale com a gente no WhatsApp.";
  for (const linha of linhas.slice(0, MAX_LINHAS)) {
    const { slug, numero, quantidade } = objeto(linha);
    const produto = typeof slug === "string" ? buscarProduto(slug) : undefined;
    if (!produto) {
      erros.itens = "Um dos modelos saiu do catálogo. Remova-o do carrinho.";
    } else if (typeof numero !== "number" || !numeroDisponivel(produto, numero)) {
      erros.itens = `${produto.nome} não está disponível nesse número.`;
    } else if (!Number.isInteger(quantidade) || (quantidade as number) < 1 || (quantidade as number) > MAX_POR_ITEM) {
      erros.itens = `Escolha de 1 a ${MAX_POR_ITEM} pares de ${produto.nome}.`;
    } else {
      itens.push({
        slug: produto.slug,
        nome: produto.nome,
        cor: produto.cor,
        numero,
        quantidade: quantidade as number,
        precoCentavos: produto.precoCentavos,
      });
    }
  }

  if (Object.keys(erros).length > 0) return { ok: false, erros };
  return {
    ok: true,
    dados: {
      chave,
      cliente,
      itens,
      subtotalCentavos: somar(itens),
      pagamento: pagamento as Pagamento,
      observacao: texto(e.observacao, 500),
    },
  };
}

export const somar = (itens: { precoCentavos: number; quantidade: number }[]) =>
  itens.reduce((total, i) => total + i.precoCentavos * i.quantidade, 0);

/** Sem letras e números que se confundem ao ler em voz alta (0/O, 1/I/L). */
export function gerarCodigo() {
  const letras = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const sorteio = crypto.getRandomValues(new Uint32Array(6));
  return "SB-" + Array.from(sorteio, (n) => letras[n % letras.length]).join("");
}

export function mensagemWhatsApp(p: Pedido) {
  const c = p.cliente;
  return [
    p.teste ? `*PEDIDO DE TESTE ${p.codigo}*` : `*Pedido ${p.codigo}*`,
    "",
    ...p.itens.map(
      (i) => `${i.quantidade}x ${i.nome} (${i.cor}), nº ${i.numero}: ${reais(i.precoCentavos * i.quantidade)}`,
    ),
    "",
    `Total das botas: ${reais(p.subtotalCentavos)}`,
    "Frete: a combinar",
    `Pagamento: ${p.pagamento === "pix" ? "Pix" : "cartão"}`,
    "",
    `Nome: ${c.nome}`,
    `Telefone: ${c.telefone}`,
    `Entrega: ${c.rua}, ${c.numero}${c.complemento ? `, ${c.complemento}` : ""}, ${c.bairro}, ${c.cidade}/${c.uf}, CEP ${c.cep}`,
    ...(p.observacao ? ["", `Observação: ${p.observacao}`] : []),
  ].join("\n");
}
