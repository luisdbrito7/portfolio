/* Portfólio — protótipo (Fase 1)
   Para adicionar um projeto, inclua um objeto em PROJETOS.
   destaque: true usa a composição grande (um por vez é o ideal). */
const PROJETOS = [
  {
    destaque: true,
    nome: "MAVIS",
    logo: "assets/mavis-logo.svg",
    descricao:
      "Plataforma de automação para Instagram. Quando alguém comenta uma palavra-chave num post, a MAVIS responde no privado com a mensagem configurada. Desenvolvi o backend: modelagem do banco, integração com a API oficial da Meta, webhooks e a fila de envio.",
    ficha: [
      ["Status", "Em análise pela Meta, ainda não aberto ao público"],
      ["Backend", "Java 25, Spring Boot 4, PostgreSQL, Flyway"],
      ["Engenharia", "Webhooks autenticados, envio assíncrono com estados, controle de duplicidade"],
      ["Qualidade", "402 testes automatizados"],
    ],
    tecnologias: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Meta Graph API", "Railway"],
    imagens: [
      { src: "assets/mavis-peca-comentou.png", alt: "Peça da marca MAVIS: Comentou. Recebeu." },
      { src: "assets/mavis-painel-automacoes.png", alt: "Interface do painel MAVIS: lista de automações com palavra-chave, status e DMs enviadas", largura: "1440", altura: "900" },
    ],
    github: { href: "https://github.com/luisdbrito7/mavis-backend-architecture", rotulo: "Arquitetura no GitHub" },
    demo: { indisponivel: "Demonstração após a aprovação da Meta" },
  },
];

const el = (tag, attrs = {}, ...filhos) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v;
    else if (k === "html") n.innerHTML = v;
    else n.setAttribute(k, v);
  }
  for (const f of filhos.flat()) if (f != null) n.append(f);
  return n;
};
const icone = (id) => {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("aria-hidden", "true");
  const u = document.createElementNS("http://www.w3.org/2000/svg", "use");
  u.setAttribute("href", "#" + id);
  s.append(u);
  return s;
};
const tags = (lista) => el("ul", { class: "tags", "aria-label": "Tecnologias" }, lista.map((t) => el("li", {}, t)));
const links = (p) => {
  const box = el("div", { class: "projeto__links" });
  if (p.github) {
    const at = { class: "link-seta", href: p.github.href };
    if (p.github.href === "#") at["data-placeholder"] = p.github.placeholder || "GitHub";
    else { at.target = "_blank"; at.rel = "noopener"; }
    box.append(el("a", at, p.github.rotulo || "Código no GitHub", icone("seta")));
  }
  if (p.demo?.href) box.append(el("a", { class: "link-seta", href: p.demo.href, "data-placeholder": p.demo.placeholder || "demonstração" }, "Ver demonstração", icone("seta")));
  if (p.demo?.indisponivel) box.append(el("span", { class: "link-indisponivel" }, p.demo.indisponivel));
  return box;
};

function renderProjetos() {
  const alvo = document.querySelector("[data-projetos]");
  if (!alvo) return;
  const secundarios = el("div", { class: "projetos-grade" });

  for (const p of PROJETOS) {
    if (p.destaque) {
      const vitrine = el("div", { class: "vitrine" },
        p.imagens.map((i, n) => el("img", { src: i.src, alt: i.alt, loading: "lazy", class: "vitrine__img vitrine__img--" + (n + 1), width: i.largura || "1080", height: i.altura || "1350" })));
      const ficha = el("dl", { class: "ficha" }, p.ficha.map(([k, v]) => el("div", {}, el("dt", {}, k), el("dd", {}, v))));
      alvo.append(el("article", { class: "projeto-destaque" },
        el("figure", { class: "projeto-destaque__midia" }, vitrine, el("figcaption", {}, "Peça da marca e painel de automações do MAVIS. Dados ilustrativos.")),
        el("div", { class: "projeto-destaque__texto" },
          el("h3", { class: "projeto-destaque__nome" }, el("img", { src: p.logo, alt: p.nome, width: "220", height: "100" })),
          el("p", { class: "projeto__descricao" }, p.descricao),
          ficha, tags(p.tecnologias), links(p))));
    } else {
      secundarios.append(el("article", { class: "projeto" + (p.placeholder ? " projeto--placeholder" : "") },
        el("div", { class: "projeto__midia" }, p.imagem ? el("img", { src: p.imagem.src, alt: p.imagem.alt, loading: "lazy" }) : [icone("selo"), el("span", {}, "Imagem ou preview")]),
        el("h3", { class: "projeto__nome" }, p.nome),
        el("p", { class: "projeto__descricao" }, p.descricao),
        tags(p.tecnologias), links(p)));
    }
  }
  if (secundarios.childElementCount) alvo.append(secundarios);
}

function navegacao() {
  const links = [...document.querySelectorAll("[data-secao]")];
  const nav = document.querySelector("[data-nav]");
  const obs = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      for (const a of links) a.toggleAttribute("aria-current", a.dataset.secao === e.target.id);
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  for (const a of links) { const s = document.getElementById(a.dataset.secao); if (s) obs.observe(s); }
  const rolou = () => nav.classList.toggle("nav--rolou", window.scrollY > 24);
  rolou(); window.addEventListener("scroll", rolou, { passive: true });

  const menu = document.querySelector("[data-menu]");
  const abrir = document.querySelector("[data-menu-abrir]");
  const fechar = () => { menu.hidden = true; abrir.setAttribute("aria-expanded", "false"); document.body.classList.remove("travado"); abrir.focus(); };
  abrir.addEventListener("click", () => { menu.hidden = false; abrir.setAttribute("aria-expanded", "true"); document.body.classList.add("travado"); menu.querySelector("a").focus(); });
  document.querySelector("[data-menu-fechar]").addEventListener("click", fechar);
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) { menu.hidden = true; abrir.setAttribute("aria-expanded", "false"); document.body.classList.remove("travado"); } });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) fechar(); });
}

function placeholders() {
  const aviso = document.querySelector("[data-aviso]");
  let t;
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-placeholder]");
    if (!a || a.getAttribute("href") !== "#") return;
    e.preventDefault();
    aviso.textContent = "Link provisório: " + a.dataset.placeholder + " ainda não foi definido.";
    aviso.hidden = false;
    clearTimeout(t);
    t = setTimeout(() => (aviso.hidden = true), 2600);
  });
}

/* Movimento de scroll: reveal com stagger e parallax sutil.
   Sem JS ou com movimento reduzido, todo o conteúdo fica visível e parado. */
function animacoesScroll() {
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduzido || !("IntersectionObserver" in window)) return;

  // [seletor, escalonar, início do escalonamento]
  const grupos = [
    [".secao__topo > *", true],
    [".ferramentas li", true],
    [".projeto-destaque__midia", false],
    [".projeto-destaque__texto > *", true],
    [".insta__titulo, .insta__handle, .insta__rodape", true],
    [".contato__titulo, .contato__frase", true],
    [".contato__canais li", true],
    [".rodape", false],
  ];
  const alvos = [];
  for (const [seletor, escalonar, inicio = 0] of grupos) {
    document.querySelectorAll(seletor).forEach((n, i) => {
      n.setAttribute("data-reveal", "");
      n.style.setProperty("--i", escalonar ? Math.min(i + inicio, 10) : 0);
      alvos.push(n);
    });
  }
  document.documentElement.classList.add("anima-scroll");
  const obs = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("visivel");
      obs.unobserve(e.target);
    }
  }, { rootMargin: "0px", threshold: 0 });
  alvos.forEach((n) => obs.observe(n));

  // Parallax: só em elementos decorativos e só em telas maiores
  if (!window.matchMedia("(min-width: 721px)").matches) return;
  const duke = document.querySelector(".hero__java");
  const vitrine = document.querySelector(".vitrine");
  const imgs = vitrine ? [...vitrine.querySelectorAll(".vitrine__img")] : [];
  let agendado = false;
  const atualizar = () => {
    agendado = false;
    const y = window.scrollY;
    if (duke && y < window.innerHeight * 1.2) duke.style.setProperty("--par", (y * 0.12).toFixed(1) + "px");
    if (vitrine) {
      const r = vitrine.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) {
        const d = r.top + r.height / 2 - window.innerHeight / 2;
        imgs[0]?.style.setProperty("--par", (d * 0.05).toFixed(1) + "px");
        imgs[1]?.style.setProperty("--par", (d * -0.035).toFixed(1) + "px");
      }
    }
  };
  const agendar = () => { if (!agendado) { agendado = true; requestAnimationFrame(atualizar); } };
  window.addEventListener("scroll", agendar, { passive: true });
  window.addEventListener("resize", agendar);
  atualizar();
}

renderProjetos();
navegacao();
placeholders();
animacoesScroll();
document.querySelectorAll("[data-ano]").forEach((n) => (n.textContent = new Date().getFullYear()));
requestAnimationFrame(() => document.documentElement.classList.add("pronto"));
