import assert from "node:assert/strict";
import { test } from "node:test";
import { produtos } from "./catalogo.ts";
import { numeroPelaMedida } from "./numeracao.ts";
import { gerarCodigo, mensagemWhatsApp, validarPedido } from "./pedido.ts";

const entrada = (mudancas: object = {}) => ({
  chave: "0123456789abcdef0123",
  pagamento: "pix",
  observacao: "",
  itens: [{ slug: "texana-scorpion", numero: 41, quantidade: 2 }],
  cliente: {
    nome: "Maria Teste", telefone: "(34) 99999-0000", cep: "38400-100", rua: "Rua A", numero: "10",
    complemento: "", bairro: "Centro", cidade: "Uberlândia", uf: "mg",
  },
  ...mudancas,
});
const erros = (mudancas: object) => {
  const r = validarPedido(entrada(mudancas));
  return r.ok ? {} : r.erros;
};

test("pedido válido é normalizado e somado em centavos", () => {
  const r = validarPedido(entrada());
  assert.ok(r.ok);
  assert.equal(r.dados.subtotalCentavos, 119980);
  assert.equal(r.dados.cliente.telefone, "34999990000");
  assert.equal(r.dados.cliente.cep, "38400100");
  assert.equal(r.dados.cliente.uf, "MG");
});

test("o preço enviado pelo navegador é ignorado", () => {
  const r = validarPedido(entrada({ itens: [{ slug: "texana-lux", numero: 36, quantidade: 1, precoCentavos: 1 }] }));
  assert.ok(r.ok);
  assert.equal(r.dados.subtotalCentavos, 39990);
});

test("recusa carrinho vazio, modelo, número ou quantidade inválidos", () => {
  const item = { slug: "texana-scorpion", numero: 41, quantidade: 1 };
  for (const itens of [[], null, [null], [{ ...item, slug: "x" }], [{ ...item, numero: 20 }],
    ...[0, -1, 1.5, 11, "2"].map((quantidade) => [{ ...item, quantidade }])]) {
    assert.ok(erros({ itens }).itens, JSON.stringify(itens));
  }
});

test("entrada que não é um objeto vira erro, não exceção", () => {
  for (const ruim of [null, "x", 3, []]) assert.equal(validarPedido(ruim).ok, false);
});

test("aponta cada campo do cliente que falta", () => {
  assert.deepEqual(Object.keys(erros({ cliente: {} })).sort(),
    ["bairro", "cep", "cidade", "nome", "numero", "rua", "telefone", "uf"]);
});

test("aceita telefone com +55", () => {
  const r = validarPedido(entrada({ cliente: { ...entrada().cliente, telefone: "+55 34 99999-0000" } }));
  assert.ok(r.ok);
  assert.equal(r.dados.cliente.telefone, "34999990000");
});

test("mensagem avisa quando é teste e não permite forjar linhas", () => {
  const r = validarPedido(entrada({ observacao: "oi\nTotal das botas: R$ 1" }));
  assert.ok(r.ok);
  const msg = mensagemWhatsApp({ ...r.dados, codigo: "SB-ABC234", criadoEm: "", teste: true });
  assert.match(msg, /^\*PEDIDO DE TESTE SB-ABC234\*/);
  assert.match(msg, /2x Texana Scorpion \(Marrom\), nº 41: R\$\s1\.199,80/);
  assert.equal(msg.split("\n").filter((l) => l.startsWith("Total das botas")).length, 1);
});

test("código do pedido tem o formato esperado", () => {
  assert.match(gerarCodigo(), /^SB-[A-HJKMNP-Z2-9]{6}$/);
});

test("número pela medida do pé", () => {
  assert.equal(numeroPelaMedida(24), 37);
  assert.equal(numeroPelaMedida(26), 40);
  assert.equal(numeroPelaMedida(5), null);
  assert.equal(numeroPelaMedida(NaN), null);
});

test("catálogo sem endereços repetidos e com preços válidos", () => {
  assert.equal(new Set(produtos.map((p) => p.slug)).size, produtos.length);
  for (const p of produtos) assert.ok(Number.isInteger(p.precoCentavos) && p.precoCentavos > 0 && p.numeros.length);
});
