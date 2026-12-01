/* =========================================================
   CATÁLOGO DE PRODUTOS
   Para adicionar um produto, copie um bloco { ... }, cole no
   fim da lista e ajuste os campos.

   Campos:
     id         texto único (não repita)                   obrigatório
     nome       nome do produto                            obrigatório
     categoria  usada nos filtros do catálogo              obrigatório
     preco      número (ex.: 49.9) ou null = "Sob consulta"
     descricao  texto curto que aparece no card e na mensagem
     imagem     caminho da foto (coloque o arquivo em img/produtos/)
     opcoes     lista opcional, ex.: ["P", "M", "G"] ou ["Azul", "Rosa"]
     destaque   true mostra o produto na página inicial

   Os itens abaixo são EXEMPLOS — substitua pelos reais.
   ========================================================= */
const PRODUTOS = [
  {
    id: "p001",
    nome: "Produto exemplo 1",
    categoria: "Categoria A",
    preco: 89.9,
    descricao: "Descrição curta do produto: material, medida ou o que mais importar para quem compra.",
    imagem: "img/produtos/sem-foto.svg",
    opcoes: ["P", "M", "G"],
    destaque: true,
  },
  {
    id: "p002",
    nome: "Produto exemplo 2",
    categoria: "Categoria A",
    preco: 129.0,
    descricao: "Descrição curta do produto.",
    imagem: "img/produtos/sem-foto.svg",
    opcoes: [],
    destaque: true,
  },
  {
    id: "p003",
    nome: "Produto exemplo 3",
    categoria: "Categoria B",
    preco: 59.9,
    descricao: "Descrição curta do produto.",
    imagem: "img/produtos/sem-foto.svg",
    opcoes: ["Azul", "Rosa", "Preto"],
    destaque: true,
  },
  {
    id: "p004",
    nome: "Produto exemplo 4",
    categoria: "Categoria B",
    preco: null,
    descricao: "Produto sob encomenda — o preço é combinado pelo WhatsApp.",
    imagem: "img/produtos/sem-foto.svg",
    opcoes: [],
    destaque: false,
  },
  {
    id: "p005",
    nome: "Produto exemplo 5",
    categoria: "Categoria C",
    preco: 39.9,
    descricao: "Descrição curta do produto.",
    imagem: "img/produtos/sem-foto.svg",
    opcoes: [],
    destaque: false,
  },
  {
    id: "p006",
    nome: "Produto exemplo 6",
    categoria: "Categoria C",
    preco: 74.5,
    descricao: "Descrição curta do produto.",
    imagem: "img/produtos/sem-foto.svg",
    opcoes: ["Único"],
    destaque: false,
  },
];
