# Noxie — catálogo online com pedido via WhatsApp

Site estático (HTML, CSS e JavaScript puros) — não precisa de servidor, banco de dados nem instalação.

## Publicar no Netlify

1. No Netlify: **Add new site → Import an existing project → GitHub** e escolha o repositório `noxie`.
2. Deixe *Build command* vazio e *Publish directory* como `.` (o `netlify.toml` já define isso).
3. A cada `git push` na branch principal o site é atualizado sozinho.

Para testar localmente: `python -m http.server 5510` na pasta e abra http://localhost:5510.

## Visual

- Cores: Oxford Blue `#0E0929` e Lemon Chiffon `#FFFACD`, com dourado suave `#D9C98A` para detalhes.
- Fontes: Cinzel (marca e títulos, inspirada na logo), Cormorant Garamond (nomes de produtos) e Manrope (texto).
- Liquid Glass mínimo: `backdrop-filter` só no topo, na sacola e no aviso. Cards usam vidro "falso" (translúcido, sem blur), a cena de fundo é pintada uma vez e só anima `transform` — e para de animar no celular. Respeita `prefers-reduced-motion` e `prefers-reduced-transparency`.

## Estrutura

```
index.html          Página de apresentação (hero, como funciona, destaques)
catalogo.html       Catálogo completo com busca e filtro por categoria
css/estilo.css      Visual (cores Oxford Blue #0E0929 e Lemon Chiffon #FFFACD)
js/config.js        Nome da loja, logo, WhatsApp, Instagram  ← editar
js/produtos.js      Lista de produtos                        ← editar
js/app.js           Cards, sacola e montagem da mensagem do WhatsApp
img/logo-noxie.*    Logo completa (hero)
img/lua.png         Ícone redondo do topo; favicon e og-noxie.jpg derivados da logo
img/produtos/       Fotos dos produtos
netlify.toml        Configuração de publicação e cache
```

## Trocar nome e logo

Em `js/config.js`:

```js
nome: "Noxie",
logo: "img/lua.png",
```

## Adicionar um produto

1. Coloque a foto em `img/produtos/` (de preferência quadrada, ~800×800, JPG ou WEBP).
2. Em `js/produtos.js`, copie um bloco e ajuste:

```js
{
  id: "p007",                     // único
  nome: "Nome do produto",
  categoria: "Categoria",         // vira um filtro automaticamente
  preco: 99.9,                    // ou null para "Sob consulta"
  descricao: "Texto curto.",
  imagem: "img/produtos/p007.jpg",
  opcoes: ["P", "M", "G"],        // opcional: tamanhos, cores…
  destaque: false,                // true aparece na página inicial
},
```

## Como o pedido funciona

- **Adicionar** → vai para a sacola. Na sacola o cliente ajusta quantidades, escreve observações e toca em **Enviar pedido pelo WhatsApp**: abre o WhatsApp com a lista, opções, valores e total já escritos.
- **Ícone verde** no card → abre o WhatsApp só com aquele produto (nome, opção, preço, descrição e código).

Não há controle de estoque: a disponibilidade é confirmada na conversa.
