import "server-only";
import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import postgres from "postgres";
import type { Pedido } from "./pedido";

/**
 * Onde os pedidos ficam guardados:
 * - com DATABASE_URL: banco Postgres (a tabela é criada no primeiro pedido);
 * - sem ela, no computador de quem desenvolve: arquivo .data/pedidos.jsonl;
 * - sem ela, no site publicado: não guarda, e o pedido segue só pelo WhatsApp.
 *
 * Devolve o pedido guardado (o original, se a mesma chave já tinha sido
 * enviada) ou null quando não há onde guardar.
 */
export async function guardarPedido(pedido: Pedido): Promise<Pedido | null> {
  if (process.env.DATABASE_URL) return guardarNoBanco(pedido, process.env.DATABASE_URL);
  if (process.env.NODE_ENV !== "production") return guardarEmArquivo(pedido);
  return null;
}

let conexao: { sql: postgres.Sql; tabela: Promise<unknown> } | undefined;

function conectar(url: string) {
  if (!conexao) {
    // prepare: false funciona também com os endereços "pooler" do Neon e Supabase.
    const sql = postgres(url, { max: 3, prepare: false, connect_timeout: 10, onnotice: () => {} });
    const tabela = sql`
      create table if not exists pedidos (
        codigo text primary key,
        chave text not null unique,
        criado_em timestamptz not null,
        teste boolean not null,
        situacao text not null default 'novo',
        subtotal_centavos integer not null,
        dados jsonb not null
      )`.execute();
    conexao = { sql, tabela };
  }
  return conexao;
}

async function guardarNoBanco(pedido: Pedido, url: string): Promise<Pedido> {
  const { sql, tabela } = conectar(url);
  try {
    await tabela;
  } catch (erro) {
    conexao = undefined; // tenta criar de novo no próximo pedido
    await sql.end({ timeout: 1 });
    throw erro;
  }
  const dados = sql.json(pedido as unknown as postgres.JSONValue);
  const [linha] = await sql<{ dados: Pedido }[]>`
    insert into pedidos (codigo, chave, criado_em, teste, subtotal_centavos, dados)
    values (${pedido.codigo}, ${pedido.chave}, ${pedido.criadoEm}, ${pedido.teste}, ${pedido.subtotalCentavos}, ${dados})
    on conflict (chave) do update set chave = excluded.chave
    returning dados`;
  return linha.dados;
}

async function guardarEmArquivo(pedido: Pedido): Promise<Pedido> {
  const arquivo = path.join(process.cwd(), ".data", "pedidos.jsonl");
  await mkdir(path.dirname(arquivo), { recursive: true });
  const conteudo = await readFile(arquivo, "utf8").catch((e: NodeJS.ErrnoException) => {
    if (e.code === "ENOENT") return "";
    throw e;
  });
  const existente = conteudo
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l) as Pedido)
    .find((p) => p.chave === pedido.chave);
  if (existente) return existente;
  await appendFile(arquivo, JSON.stringify(pedido) + "\n");
  return pedido;
}
