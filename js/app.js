/* =========================================================
   Funções compartilhadas: identidade da loja, cards de produto,
   sacola e envio do pedido pelo WhatsApp.
   ========================================================= */

const ICONES = {
  whats: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91A9.85 9.85 0 0 0 12.04 2Zm5.8 14.03c-.25.69-1.44 1.32-1.98 1.37-.51.05-.99.24-3.32-.69-2.8-1.1-4.58-3.97-4.72-4.15-.14-.19-1.13-1.5-1.13-2.86 0-1.36.71-2.03.97-2.31.25-.28.55-.35.74-.35l.53.01c.17.01.4-.06.62.48.23.55.78 1.91.85 2.05.07.14.12.3.02.48-.09.19-.14.3-.28.47-.14.16-.29.36-.42.49-.14.14-.28.29-.12.57.16.28.72 1.19 1.55 1.93 1.07.95 1.97 1.24 2.25 1.38.28.14.44.12.6-.07.17-.19.7-.82.89-1.1.18-.28.37-.23.62-.14.25.09 1.6.76 1.88.89.27.14.46.21.53.32.07.12.07.67-.18 1.37Z"/></svg>',
  sacola: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 7h12l-1 13H7L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
  mais: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
};

const SEM_FOTO = "img/produtos/sem-foto.svg";
const CHAVE_SACOLA = "catalogo-sacola-v1";

/* ---------- utilidades ---------- */
function formatarPreco(valor) {
  if (valor === null || valor === undefined || valor === "") return "Sob consulta";
  return Number(valor).toLocaleString("pt-BR", { style: "currency", currency: LOJA.moeda || "BRL" });
}

function el(tag, atributos = {}, filhos = []) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(atributos)) {
    if (k === "class") n.className = v;
    else if (k === "html") n.innerHTML = v;
    else if (k === "text") n.textContent = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  for (const f of [].concat(filhos)) if (f) n.append(f);
  return n;
}

function linkWhats(texto) {
  return `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(texto)}`;
}

function abrirWhats(texto) {
  window.open(linkWhats(texto), "_blank", "noopener");
}

function produtoPorId(id) {
  return PRODUTOS.find((p) => p.id === id);
}

/* ---------- identidade da loja ---------- */
function aplicarMarca() {
  const inicial = (LOJA.nome || "?").trim().charAt(0).toUpperCase();

  document.querySelectorAll('[data-loja="nome"]').forEach((n) => (n.textContent = LOJA.nome));
  document.querySelectorAll('[data-loja="slogan"]').forEach((n) => (n.textContent = LOJA.slogan));
  document.querySelectorAll('[data-loja="whats-exibicao"]').forEach((n) => (n.textContent = LOJA.whatsappExibicao));
  document.querySelectorAll('[data-loja="ano"]').forEach((n) => (n.textContent = new Date().getFullYear()));

  document.querySelectorAll('[data-loja="logo"]').forEach((n) => {
    n.textContent = "";
    if (LOJA.logo) {
      const img = el("img", { src: LOJA.logo, alt: `Logo ${LOJA.nome}` });
      img.onerror = () => { n.textContent = inicial; };
      n.append(img);
    } else {
      n.textContent = inicial;
    }
  });

  document.querySelectorAll("[data-whats-contato]").forEach((a) => {
    a.href = linkWhats(`Olá! Vim pelo catálogo da ${LOJA.nome} e gostaria de mais informações.`);
    a.target = "_blank";
    a.rel = "noopener";
  });

  document.querySelectorAll("[data-instagram]").forEach((a) => {
    if (LOJA.instagram) { a.href = LOJA.instagram; a.target = "_blank"; a.rel = "noopener"; }
    else a.remove();
  });

  document.title = document.title.replace("{loja}", LOJA.nome);
}

/* ---------- card de produto ---------- */
function criarCard(p) {
  const foto = el("img", { src: p.imagem || SEM_FOTO, alt: p.nome, loading: "lazy" });
  foto.onerror = () => { foto.onerror = null; foto.src = SEM_FOTO; };

  let seletor = null;
  if (p.opcoes && p.opcoes.length > 1) {
    seletor = el("select", { "aria-label": `Opção de ${p.nome}` },
      p.opcoes.map((o) => el("option", { value: o, text: o })));
  }
  const opcaoEscolhida = () => (seletor ? seletor.value : (p.opcoes && p.opcoes[0]) || "");

  const corpo = el("div", { class: "card-corpo" }, [
    el("h3", { text: p.nome }),
    p.descricao ? el("p", { class: "card-desc", text: p.descricao }) : null,
    seletor,
    el("div", { class: "card-preco" + (p.preco == null ? " consulta" : ""), text: formatarPreco(p.preco) }),
    el("div", { class: "card-acoes" }, [
      el("button", {
        class: "btn btn-escuro", type: "button",
        html: `${ICONES.mais}<span>Adicionar</span>`,
        onclick: () => Sacola.adicionar(p.id, opcaoEscolhida()),
      }),
      el("button", {
        class: "btn btn-whats btn-icone", type: "button",
        title: "Pedir só este pelo WhatsApp", "aria-label": `Pedir ${p.nome} pelo WhatsApp`,
        html: ICONES.whats,
        onclick: () => abrirWhats(mensagemProduto(p, opcaoEscolhida())),
      }),
    ]),
  ]);

  return el("article", { class: "card" }, [
    el("div", { class: "card-foto" }, [foto, el("span", { class: "card-cat", text: p.categoria })]),
    corpo,
  ]);
}

function renderizarGrade(container, lista) {
  container.textContent = "";
  lista.forEach((p) => container.append(criarCard(p)));
}

/* ---------- mensagens ---------- */
function mensagemProduto(p, opcao) {
  const linhas = [
    `Olá! Tenho interesse neste produto do catálogo da ${LOJA.nome}:`,
    "",
    `*${p.nome}*`,
  ];
  if (opcao) linhas.push(`Opção: ${opcao}`);
  linhas.push(`Preço: ${formatarPreco(p.preco)}`);
  if (p.descricao) linhas.push(p.descricao);
  linhas.push(`Código: ${p.id}`, "", "Pode me passar mais detalhes?");
  return linhas.join("\n");
}

function mensagemPedido(itens, obs) {
  const linhas = [`Olá! Gostaria de fazer este pedido pelo catálogo da ${LOJA.nome}:`, ""];
  let total = 0;
  let temConsulta = false;
  itens.forEach(({ produto, opcao, qtd }) => {
    const sub = produto.preco == null ? null : produto.preco * qtd;
    if (sub == null) temConsulta = true; else total += sub;
    linhas.push(`• ${qtd}x *${produto.nome}*${opcao ? ` (${opcao})` : ""} — ${formatarPreco(sub)}  [${produto.id}]`);
  });
  linhas.push("", `*Total estimado: ${formatarPreco(total)}*${temConsulta ? " + itens sob consulta" : ""}`);
  if (obs) linhas.push("", `Observações: ${obs}`);
  linhas.push("", "Aguardo a confirmação. Obrigado(a)!");
  return linhas.join("\n");
}

/* ---------- sacola ---------- */
const Sacola = {
  itens: [],

  carregar() {
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE_SACOLA) || "[]");
      this.itens = Array.isArray(salvo) ? salvo.filter((i) => produtoPorId(i.id)) : [];
    } catch { this.itens = []; }
  },
  salvar() {
    try { localStorage.setItem(CHAVE_SACOLA, JSON.stringify(this.itens)); } catch {}
    this.renderizar();
  },
  adicionar(id, opcao) {
    const existente = this.itens.find((i) => i.id === id && i.opcao === opcao);
    if (existente) existente.qtd += 1;
    else this.itens.push({ id, opcao, qtd: 1 });
    this.salvar();
    avisar(`${produtoPorId(id).nome} adicionado à sacola`);
  },
  alterar(indice, delta) {
    const item = this.itens[indice];
    if (!item) return;
    item.qtd += delta;
    if (item.qtd <= 0) this.itens.splice(indice, 1);
    this.salvar();
  },
  remover(indice) {
    this.itens.splice(indice, 1);
    this.salvar();
  },
  quantidade() {
    return this.itens.reduce((s, i) => s + i.qtd, 0);
  },

  montar() {
    const gaveta = el("aside", { class: "gaveta", "aria-label": "Sacola", "aria-hidden": "true" });
    gaveta.innerHTML = `
      <div class="gaveta-topo">
        <h2>Sua sacola</h2>
        <button class="fechar" type="button" aria-label="Fechar sacola">&times;</button>
      </div>
      <div class="gaveta-itens"></div>
      <div class="gaveta-rodape">
        <div class="total"><div>Total estimado<small>Frete e pagamento combinados no WhatsApp</small></div><span></span></div>
        <textarea placeholder="Observações (opcional): cor, entrega, presente…" aria-label="Observações do pedido"></textarea>
        <button class="btn btn-whats btn-bloco enviar" type="button">${ICONES.whats}<span>Enviar pedido pelo WhatsApp</span></button>
      </div>`;
    const veu = el("div", { class: "veu", onclick: () => this.fechar() });
    document.body.append(veu, gaveta);

    this.gaveta = gaveta;
    gaveta.querySelector(".fechar").addEventListener("click", () => this.fechar());
    gaveta.querySelector(".enviar").addEventListener("click", () => this.enviar());
    document.querySelectorAll("[data-abrir-sacola]").forEach((b) => b.addEventListener("click", () => this.abrir()));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") this.fechar(); });

    this.carregar();
    this.renderizar();
  },
  abrir() {
    document.body.classList.add("sacola-aberta");
    this.gaveta.setAttribute("aria-hidden", "false");
    this.gaveta.querySelector(".fechar").focus();
  },
  fechar() {
    document.body.classList.remove("sacola-aberta");
    this.gaveta.setAttribute("aria-hidden", "true");
  },
  renderizar() {
    const qtd = this.quantidade();
    document.querySelectorAll("[data-contador]").forEach((c) => {
      c.textContent = qtd;
      c.dataset.vazio = qtd === 0;
    });
    if (!this.gaveta) return;

    const lista = this.gaveta.querySelector(".gaveta-itens");
    lista.textContent = "";
    let total = 0;
    let temConsulta = false;

    if (!this.itens.length) {
      lista.append(el("p", { class: "vazio", text: "Sua sacola está vazia. Escolha produtos no catálogo e eles aparecem aqui." }));
    }

    this.itens.forEach((item, i) => {
      const p = produtoPorId(item.id);
      if (p.preco == null) temConsulta = true; else total += p.preco * item.qtd;
      const foto = el("img", { src: p.imagem || SEM_FOTO, alt: "" });
      foto.onerror = () => { foto.onerror = null; foto.src = SEM_FOTO; };
      lista.append(el("div", { class: "item" }, [
        foto,
        el("div", {}, [
          el("div", { class: "item-nome", text: p.nome }),
          el("div", { class: "item-info", text: [item.opcao, formatarPreco(p.preco)].filter(Boolean).join(" · ") }),
          el("div", { class: "qtd" }, [
            el("button", { type: "button", "aria-label": "Diminuir", text: "−", onclick: () => this.alterar(i, -1) }),
            el("span", { text: item.qtd }),
            el("button", { type: "button", "aria-label": "Aumentar", text: "+", onclick: () => this.alterar(i, 1) }),
          ]),
        ]),
        el("button", { class: "remover", type: "button", text: "Remover", onclick: () => this.remover(i) }),
      ]));
    });

    this.gaveta.querySelector(".total span").textContent =
      formatarPreco(total) + (temConsulta ? " + consulta" : "");
    this.gaveta.querySelector(".enviar").disabled = !this.itens.length;
    this.gaveta.querySelector(".enviar").style.opacity = this.itens.length ? 1 : 0.5;
  },
  enviar() {
    if (!this.itens.length) return;
    const itens = this.itens.map((i) => ({ produto: produtoPorId(i.id), opcao: i.opcao, qtd: i.qtd }));
    const obs = this.gaveta.querySelector("textarea").value.trim();
    abrirWhats(mensagemPedido(itens, obs));
  },
};

/* ---------- aviso flutuante ---------- */
let temporizadorAviso;
function avisar(texto) {
  let aviso = document.querySelector(".aviso");
  if (!aviso) {
    aviso = el("div", { class: "aviso", role: "status", "aria-live": "polite" });
    document.body.append(aviso);
  }
  aviso.textContent = texto;
  requestAnimationFrame(() => aviso.classList.add("visivel"));
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => aviso.classList.remove("visivel"), 2200);
}

/* ---------- início ---------- */
document.addEventListener("DOMContentLoaded", () => {
  aplicarMarca();
  Sacola.montar();
});
