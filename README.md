# Solimar Boots

Loja online da Solimar Boots, feita em Next.js. O cliente escolhe o modelo e o número, preenche a entrega e envia o pedido pronto pelo WhatsApp. O site não cobra nada.

## Rodar no computador

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # regras de pedido, preço e numeração
```

## Trocar um modelo de exemplo por um real

1. Coloque a foto em `public/assets/images` (quadrada, com pelo menos 1200 px).
2. Edite o item em `src/lib/catalogo.ts`: nome, descrição, preço em centavos (`59990` é R$ 599,90), números e foto.

Um número sem disponibilidade vai em `esgotados`. As botinas usam um desenho até terem foto: troque `{ tipo: "desenho", ... }` por `foto("arquivo.jpg")`.

## Onde ficam os pedidos

- **No computador:** em `.data/pedidos.jsonl`.
- **No site publicado:** em um banco Postgres, se a variável `DATABASE_URL` existir. A tabela `pedidos` é criada sozinha.
- **No site publicado sem `DATABASE_URL`:** o pedido não é guardado e chega só pelo WhatsApp.

## Antes de abrir a loja

- [ ] Trocar modelos, fotos, preços e descrições de exemplo. As fotos da Texana Especial e do Coturno Black parecem ser de outros fabricantes.
- [ ] Trocar a bota da página inicial (`destaque-recorte.png`).
- [ ] Conferir WhatsApp e e-mail em `src/config/loja.ts`.
- [ ] Revisar os textos de trocas e privacidade e incluir CNPJ e endereço no rodapé.
- [ ] Definir por quantos meses os pedidos ficam guardados, pôr o prazo na página de privacidade e apagar os antigos.
- [ ] Configurar `DATABASE_URL`.
- [ ] Mudar `demonstracao` para `false` em `src/config/loja.ts`. Isso tira o aviso do topo, libera o Google e para de marcar pedidos como teste.
