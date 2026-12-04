/* =========================================================
   CATÁLOGO DE PRODUTOS — NOXIE
   Para adicionar um produto, copie um bloco { ... }, cole no
   fim da lista e ajuste os campos.

   Campos:
     id         texto único (não repita)                   obrigatório
     nome       nome do produto                            obrigatório
     categoria  usada nos filtros do catálogo              obrigatório
     preco      número (ex.: 49.9) ou null = "Sob consulta"
     descricao  texto curto que aparece no card e na mensagem
     imagem     caminho da foto (coloque o arquivo em img/produtos/)
                se o arquivo não existir, aparece "foto em breve"
     opcoes     lista opcional, ex.: ["P", "M", "G"] ou ["Azul", "Rosa"]
     destaque   true mostra o produto na página inicial
   ========================================================= */
const PRODUTOS = [
  /* ---------- Presilhas ---------- */
  {
    id: "pr01",
    nome: "Presilha Estrela Volumosa",
    categoria: "Presilhas",
    preco: 3.0,
    descricao: "Uma estrela grande em relevo, com acabamento prateado brilhante.",
    imagem: "img/produtos/presilha-estrela-volumosa.jpg",
  },
  {
    id: "pr02",
    nome: "Presilha Estrela Glitter",
    categoria: "Presilhas",
    preco: 3.0,
    descricao: "Estrela vazada com glitter prateado, com pingentes de estrelas, coração e pérola.",
    imagem: "img/produtos/presilha-estrela-glitter.jpg",
    destaque: true,
  },
  {
    id: "pr03",
    nome: "Presilha Estrela Clique",
    categoria: "Presilhas",
    preco: 4.0,
    descricao: "Estrela em relevo prateada, com fecho de pressão.",
    imagem: "img/produtos/presilha-estrela-clique.jpg",
  },
  {
    id: "pr04",
    nome: "Presilha Estrela Volumosa Tic-Tac",
    categoria: "Presilhas",
    preco: 4.0,
    descricao: "Uma estrela grande em relevo, com acabamento prateado brilhante, em presilha tic-tac.",
    imagem: "img/produtos/presilha-estrela-volumosa-tic-tac.jpg",
  },
  {
    id: "pr05",
    nome: "Presilha Duo de Estrelas",
    categoria: "Presilhas",
    preco: 4.0,
    descricao: "Duas estrelas vazadas e sobrepostas, em prateado liso.",
    imagem: "img/produtos/presilha-duo-de-estrelas.jpg",
  },
  {
    id: "pr06",
    nome: "Presilha Estrelas de Arame",
    categoria: "Presilhas",
    preco: 4.0,
    descricao: "Três estrelas de contorno fino, com um pingente de estrela.",
    imagem: "img/produtos/presilha-estrelas-de-arame.jpg",
  },
  {
    id: "pr07",
    nome: "Presilha Trio de Estrelas",
    categoria: "Presilhas",
    preco: 5.0,
    descricao: "Três estrelas vazadas em prateado, com topo texturizado.",
    imagem: "img/produtos/presilha-trio-de-estrelas.jpg",
    destaque: true,
  },

  /* ---------- Colares ---------- */
  {
    id: "co01",
    nome: "Colar Cruz Ornamentada",
    categoria: "Colares",
    preco: 20.0,
    descricao: "Corrente prateada com pingente de cruz grande, com detalhes em relevo e filigrana.",
    imagem: "img/produtos/colar-cruz-ornamentada.jpg",
    destaque: true,
  },
  {
    id: "co02",
    nome: "Colar Espiral",
    categoria: "Colares",
    preco: 10.0,
    descricao: "Cordão preto com pingente prateado de espiral texturizada.",
    imagem: "img/produtos/colar-espiral.jpg",
  },
  {
    id: "co03",
    nome: "Colar Estrela Cristal",
    categoria: "Colares",
    preco: 15.0,
    descricao: "Corrente prateada com estrela vazada de cristais e miolo preto.",
    imagem: "img/produtos/colar-estrela-cristal.jpg",
    destaque: true,
  },
  {
    id: "co04",
    nome: "Colar Estrelas e Cristais",
    categoria: "Colares",
    preco: 15.0,
    descricao: "Gargantilha de cristais com pingentes de estrelas e brilhos de cristal.",
    imagem: "img/produtos/colar-estrelas-e-cristais.jpg",
  },
  {
    id: "co05",
    nome: "Colar Estrela Contas Pretas",
    categoria: "Colares",
    preco: 10.0,
    descricao: "Corrente de contas pretas com pingente de estrela com cristais e borda texturizada.",
    imagem: "img/produtos/colar-estrela-contas-pretas.jpg",
  },
  {
    id: "co06",
    nome: "Colar Coração Cristal",
    categoria: "Colares",
    preco: 10.0,
    descricao: "Corrente com contas pretas e prateadas, com pingente de coração e cristais.",
    imagem: "img/produtos/colar-coracao-cristal.jpg",
  },
  {
    id: "co07",
    nome: "Colar Pentagrama de Arame Farpado",
    categoria: "Colares",
    preco: 15.0,
    descricao: "Corrente prateada com pentagrama de arame farpado.",
    imagem: "img/produtos/colar-pentagrama-arame-farpado.jpg",
  },
  {
    id: "co08",
    nome: "Colar Cruz Gótica",
    categoria: "Colares",
    preco: 20.0,
    descricao: "Corrente prateada com pingente de cruz gótica pontiaguda e pedra preta no centro.",
    imagem: "img/produtos/colar-cruz-gotica.jpg",
  },

  /* ---------- Chaveiros ---------- */
  {
    id: "ch01",
    nome: "Chaveiro Nirvana",
    categoria: "Chaveiros",
    preco: 8.0,
    descricao: "Chaveiro preto e branco com a carinha sorridente e o logo da banda, com corrente de bolinhas.",
    imagem: "img/produtos/chaveiro-nirvana.jpg",
  },
  {
    id: "ch02",
    nome: "Chaveiro Dragão",
    categoria: "Chaveiros",
    preco: 15.0,
    descricao: "Dragãozinho articulado dourado, com asas abertas e argola prateada.",
    imagem: "img/produtos/chaveiro-dragao.jpg",
  },
  {
    id: "ch03",
    nome: "Chaveiro Metallica",
    categoria: "Chaveiros",
    preco: 8.0,
    descricao: "Logo da banda em preto e branco, com corrente de bolinhas.",
    imagem: "img/produtos/chaveiro-metallica.jpg",
  },
  {
    id: "ch04",
    nome: "Chaveiro KISS",
    categoria: "Chaveiros",
    preco: 8.0,
    descricao: "Logo da banda em preto e branco, com corrente de bolinhas.",
    imagem: "img/produtos/chaveiro-kiss.jpg",
  },
  {
    id: "ch05",
    nome: "Chaveiro Rock Caveira",
    categoria: "Chaveiros",
    preco: 8.0,
    descricao: "Palavra \"ROCK\" em preto e branco, com uma caveira no lugar do \"O\".",
    imagem: "img/produtos/chaveiro-rock-caveira.jpg",
  },
  {
    id: "ch06",
    nome: "Chaveiro Palheta Rock",
    categoria: "Chaveiros",
    preco: 8.0,
    descricao: "Palheta de guitarra preta com a mão de chifrinhos e a palavra \"ROCK\".",
    imagem: "img/produtos/chaveiro-palheta-rock.jpg",
  },
  {
    id: "ch07",
    nome: "Chaveiro Hexágono",
    categoria: "Chaveiros",
    preco: 8.0,
    descricao: "Hexágono amarelo com camadas encaixadas, com argola prateada.",
    imagem: "img/produtos/chaveiro-hexagono.jpg",
  },
  {
    id: "ch08",
    nome: "Chaveiro AC/DC",
    categoria: "Chaveiros",
    preco: 8.0,
    descricao: "Logo da banda em preto e branco, com corrente de bolinhas.",
    imagem: "img/produtos/chaveiro-acdc.jpg",
  },
  {
    id: "ch09",
    nome: "Chaveiro Miku Articulado",
    categoria: "Chaveiros",
    preco: 15.0,
    descricao: "Miku de olhos fechados: personagem de cabelo azul com maria-chiquinhas longas e brilho no cabelo e na roupa.",
    imagem: "img/produtos/chaveiro-miku-articulado.jpg",
  },
  {
    id: "ch10",
    nome: "Chaveiro Cinnamoroll",
    categoria: "Chaveiros",
    preco: 8.0,
    descricao: "Cachorrinho branco de orelhas longas e bochechas rosas.",
    imagem: "img/produtos/chaveiro-cinnamoroll.jpg",
  },
  {
    id: "ch11",
    nome: "Chaveiro Hello Kitty",
    categoria: "Chaveiros",
    preco: 8.0,
    descricao: "Carinha branca com laço rosa.",
    imagem: "img/produtos/chaveiro-hello-kitty.jpg",
  },
  {
    id: "ch12",
    nome: "Chaveiro Kuromi",
    categoria: "Chaveiros",
    preco: 8.0,
    descricao: "Capuz preto com caveirinha rosa.",
    imagem: "img/produtos/chaveiro-kuromi.jpg",
  },
  {
    id: "ch13",
    nome: "Chaveiro Gorillaz",
    categoria: "Chaveiros",
    preco: 8.0,
    descricao: "Logo da banda com os integrantes em preto e branco.",
    imagem: "img/produtos/chaveiro-gorillaz.jpg",
  },
];
