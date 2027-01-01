/**
 * Catálogo da loja. Para trocar um modelo de exemplo por um real, edite o item
 * aqui e coloque a foto em public/assets/images. Nenhuma tela precisa mudar.
 */
export type Categoria = "texanas" | "botinas" | "coturnos";

export type Imagem =
  | { tipo: "foto"; src: string; /** A foto tem fundo transparente ou branco */ inteira?: boolean; /** Ponto da foto que fica à vista no recorte quadrado, ex.: "50% 80%" */ foco?: string }
  | { tipo: "desenho"; cor: string };

export type Produto = {
  slug: string;
  nome: string;
  categoria: Categoria;
  cor: string;
  descricao: string;
  /** Em centavos, para não errar conta com casas decimais. */
  precoCentavos: number;
  numeros: number[];
  /** Números sem disponibilidade no momento. */
  esgotados?: number[];
  imagem: Imagem;
  destaque?: boolean;
};

export const categorias: Record<Categoria, string> = {
  texanas: "Texanas",
  botinas: "Botinas",
  coturnos: "Coturnos",
};

const de = (inicio: number, fim: number) =>
  Array.from({ length: fim - inicio + 1 }, (_, i) => inicio + i);

const foto = (arquivo: string, inteira = false, foco?: string): Imagem => ({
  tipo: "foto",
  src: `/assets/images/${arquivo}`,
  inteira,
  foco,
});

export const produtos: Produto[] = [
  {
    slug: "texana-scorpion",
    nome: "Texana Scorpion",
    categoria: "texanas",
    cor: "Marrom",
    descricao: "Cano médio com um escorpião bordado em linha dourada e pespontos no peito do pé.",
    precoCentavos: 59990,
    numeros: de(37, 45),
    imagem: foto("texanascorpion.png"),
    destaque: true,
  },
  {
    slug: "texana-cactus",
    nome: "Texana Cactus",
    categoria: "texanas",
    cor: "Verde-oliva",
    descricao: "Cano curto, salto médio e bordado de cacto com flores na lateral.",
    precoCentavos: 54990,
    numeros: de(33, 40),
    imagem: foto("texanacactus.png", false, "50% 85%"),
    destaque: true,
  },
  {
    slug: "texana-rodeio",
    nome: "Texana Rodeio",
    categoria: "texanas",
    cor: "Preta",
    descricao: "Toda preta, de cano alto, com pesponto claro em forma de chama.",
    precoCentavos: 69990,
    numeros: de(37, 45),
    imagem: foto("texanarodeio.png", false, "50% 57%"),
    destaque: true,
  },
  {
    slug: "texana-lux",
    nome: "Texana Lux",
    categoria: "texanas",
    cor: "Off-white",
    descricao: "Cano curto com fivela trabalhada, bico fino e salto preto.",
    precoCentavos: 39990,
    numeros: de(33, 40),
    imagem: foto("texanalux.png"),
    destaque: true,
  },
  {
    slug: "texana-especial",
    nome: "Texana Especial",
    categoria: "texanas",
    cor: "Preta e caramelo",
    descricao: "Bico quadrado, pé preto e cano caramelo com cruz e arabescos bordados.",
    precoCentavos: 49990,
    numeros: de(37, 45),
    imagem: foto("texana.png", true),
  },
  {
    slug: "botina-elastico-cafe",
    nome: "Botina Elástico",
    categoria: "botinas",
    cor: "Café",
    descricao: "Cano baixo com elástico nas laterais e puxador atrás, fácil de calçar.",
    precoCentavos: 28990,
    numeros: de(36, 45),
    imagem: { tipo: "desenho", cor: "#6b3f1d" },
  },
  {
    slug: "botina-elastico-mostarda",
    nome: "Botina Mostarda",
    categoria: "botinas",
    cor: "Mostarda",
    descricao: "O mesmo corte da Botina Elástico em tom mostarda, com pesponto aparente.",
    precoCentavos: 29990,
    numeros: de(36, 45),
    imagem: { tipo: "desenho", cor: "#b9791c" },
  },
  {
    slug: "coturno-black",
    nome: "Coturno Black",
    categoria: "coturnos",
    cor: "Preto",
    descricao: "Cano médio com cadarço e solado tratorado alto.",
    precoCentavos: 44990,
    numeros: de(34, 44),
    imagem: foto("card1blackboot.jpg", true),
  },
  {
    slug: "coturno-oficina",
    nome: "Coturno Oficina",
    categoria: "coturnos",
    cor: "Marrom-escuro",
    descricao: "Biqueira costurada, cadarço até o alto do cano e sola baixa.",
    precoCentavos: 47990,
    numeros: de(37, 45),
    imagem: foto("navbar icon.png"),
  },
];

export const buscarProduto = (slug: string) => produtos.find((p) => p.slug === slug);

export const numeroDisponivel = (p: Produto, numero: number) =>
  p.numeros.includes(numero) && !p.esgotados?.includes(numero);

export const reais = (centavos: number) =>
  (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
