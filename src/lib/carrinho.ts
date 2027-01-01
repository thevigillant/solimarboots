"use client";
import { useSyncExternalStore } from "react";
import { buscarProduto, numeroDisponivel } from "./catalogo";
import { MAX_POR_ITEM, type ItemCarrinho } from "./pedido";

const CHAVE = "solimar:carrinho";
const VAZIO: ItemCarrinho[] = [];
const ouvintes = new Set<() => void>();
let lido: string | null = null;
let itens: ItemCarrinho[] = VAZIO;
/** Usado quando o navegador bloqueia o localStorage. */
let memoria: string | null = null;

function lerTexto() {
  try {
    return localStorage.getItem(CHAVE) ?? memoria;
  } catch {
    return memoria;
  }
}

function ler(): ItemCarrinho[] {
  const texto = lerTexto();
  if (texto === lido) return itens;
  lido = texto;
  try {
    const dados: unknown = JSON.parse(texto ?? "[]");
    // Ignora modelos ou números que saíram do catálogo desde a última visita.
    itens = (Array.isArray(dados) ? (dados as ItemCarrinho[]) : []).filter((i) => {
      const p = buscarProduto(i?.slug);
      return p && numeroDisponivel(p, i.numero) && i.quantidade >= 1 && i.quantidade <= MAX_POR_ITEM;
    });
  } catch {
    itens = VAZIO;
  }
  return itens;
}

function gravar(novos: ItemCarrinho[]) {
  memoria = JSON.stringify(novos);
  try {
    localStorage.setItem(CHAVE, memoria);
  } catch {}
  ouvintes.forEach((avisar) => avisar());
}

function assinar(avisar: () => void) {
  ouvintes.add(avisar);
  window.addEventListener("storage", avisar);
  return () => {
    ouvintes.delete(avisar);
    window.removeEventListener("storage", avisar);
  };
}

const mesmo = (a: ItemCarrinho, slug: string, numero: number) => a.slug === slug && a.numero === numero;

export function adicionar(slug: string, numero: number) {
  const atuais = ler();
  const existe = atuais.some((i) => mesmo(i, slug, numero));
  gravar(
    existe
      ? atuais.map((i) =>
          mesmo(i, slug, numero) ? { ...i, quantidade: Math.min(MAX_POR_ITEM, i.quantidade + 1) } : i,
        )
      : [...atuais, { slug, numero, quantidade: 1 }],
  );
}

export function mudarQuantidade(slug: string, numero: number, quantidade: number) {
  const q = Math.min(MAX_POR_ITEM, Math.max(1, quantidade));
  gravar(ler().map((i) => (mesmo(i, slug, numero) ? { ...i, quantidade: q } : i)));
}

export const remover = (slug: string, numero: number) => gravar(ler().filter((i) => !mesmo(i, slug, numero)));

export const esvaziar = () => gravar([]);

export function useCarrinho() {
  const atuais = useSyncExternalStore(assinar, ler, () => VAZIO);
  const pronto = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const linhas = atuais.map((i) => ({ ...i, produto: buscarProduto(i.slug)! }));
  return {
    pronto,
    itens: atuais,
    linhas,
    pares: atuais.reduce((n, i) => n + i.quantidade, 0),
    subtotalCentavos: linhas.reduce((t, l) => t + l.produto.precoCentavos * l.quantidade, 0),
  };
}
