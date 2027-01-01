import { loja } from "@/config/loja";
import { gerarCodigo, validarPedido, type Pedido } from "@/lib/pedido";
import { guardarPedido } from "@/lib/repositorio-pedidos";

export async function POST(request: Request) {
  const corpo = await request.json().catch(() => null);
  const resultado = validarPedido(corpo);
  if (!resultado.ok) return Response.json({ erros: resultado.erros }, { status: 400 });

  const pedido: Pedido = {
    ...resultado.dados,
    codigo: gerarCodigo(),
    criadoEm: new Date().toISOString(),
    teste: loja.demonstracao,
  };

  try {
    const guardado = await guardarPedido(pedido);
    return Response.json({ pedido: guardado ?? pedido, guardado: guardado !== null }, { status: 201 });
  } catch (erro) {
    console.error("Falha ao guardar pedido", pedido.codigo, erro);
    return Response.json(
      { erros: { geral: "Não foi possível registrar o pedido agora. Tente de novo em alguns instantes." } },
      { status: 503 },
    );
  }
}
