/* Portfólio
   Para adicionar um projeto, inclua um objeto em PROJETOS.
   Textos podem ser uma string (igual nos dois idiomas) ou { pt, en }.
   destaque: true usa a composição grande (um por vez é o ideal). */
const PROJETOS = [
  {
    destaque: true,
    nome: "MAVIS",
    logo: { escuro: "assets/mavis-logo.svg", claro: "assets/mavis-logo-claro.svg" },
    descricao: {
      pt: "Plataforma de automação para Instagram. Quando alguém comenta uma palavra-chave num post, a MAVIS responde no privado com a mensagem configurada. Desenvolvi o backend: modelagem do banco, integração com a API oficial da Meta, webhooks e a fila de envio.",
      en: "Instagram automation platform. When someone comments a keyword on a post, MAVIS replies privately with the configured message. I built the backend: database modeling, integration with Meta's official API, webhooks and the send queue.",
    },
    ficha: [
      ["Status", { pt: "Em análise pela Meta, ainda não aberto ao público", en: "Under review by Meta, not yet open to the public" }],
      ["Backend", "Java 25, Spring Boot 4, PostgreSQL, Flyway"],
      [{ pt: "Engenharia", en: "Engineering" }, { pt: "Webhooks autenticados, envio assíncrono com estados, controle de duplicidade", en: "Authenticated webhooks, asynchronous sending with states, duplicate control" }],
      [{ pt: "Qualidade", en: "Quality" }, { pt: "402 testes automatizados", en: "402 automated tests" }],
    ],
    tecnologias: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Meta Graph API", "Railway"],
    imagens: [
      { src: "assets/mavis-peca-comentou.png", alt: { pt: "Peça da marca MAVIS: Comentou. Recebeu.", en: "MAVIS brand piece: Commented. Received." } },
      { src: "assets/mavis-painel-automacoes.png", alt: { pt: "Interface do painel MAVIS: lista de automações com palavra-chave, status e DMs enviadas", en: "MAVIS dashboard: list of automations with keyword, status and DMs sent" }, largura: "1440", altura: "900" },
    ],
    legenda: { pt: "Peça da marca e painel de automações do MAVIS. Dados ilustrativos.", en: "MAVIS brand piece and automations dashboard. Illustrative data." },
    github: { href: "https://github.com/luisdbrito7/mavis-backend-architecture", rotulo: { pt: "Arquitetura no GitHub", en: "Architecture on GitHub" } },
    demo: { indisponivel: { pt: "Demonstração após a aprovação da Meta", en: "Demo after Meta's approval" } },
  },
];

/* Traduções para inglês. O português é o texto escrito no HTML. */
const EN = {
  "titulo": "Luís de Brito · Computer Engineering",
  "descricao": "Portfolio of Luís de Brito, Computer Engineering student and software developer.",
  "pular": "Skip to content",
  "marca": "Luís de Brito, home",
  "secoes": "Sections",
  "idioma": "Language",
  "nav.sobre": "About",
  "nav.projetos": "Projects",
  "nav.contato": "Contact",
  "fechar": "Close",
  "hero.area": 'Computer Engineering, IFMA <span aria-hidden="true">/</span> Software Engineering',
  "hero.bio": "I study Computer Engineering at IFMA and chose Software Engineering as my focus. It is where the word engineering makes the most sense to me: taking an idea, thinking through the solution and building it until it truly works.",
  "hero.email": "Send e-mail",
  "redes": "Social links",
  "duke": "Duke, the Java mascot, waving",
  "agora.rotulo": "Now",
  "agora.texto": "Studying Computer Engineering at IFMA, focused on back-end",
  "stack.titulo": "Everyday<br>tools",
  "stack.intro": "My ground is what runs behind the scenes: the application logic, the data and the infrastructure that keeps everything standing.",
  "ferramentas": "Tools",
  "stack.rest": "REST APIs",
  "projetos.titulo": "Projects",
  "projetos.intro": "Systems that made it off the drawing board. Each one with code, decisions and what is still missing.",
  "insta.titulo": "Engineering, on video",
  "insta.texto": "On Instagram I create technical content and videos about software engineering and development: what I am studying, building and learning along the way.",
  "insta.botao": "Follow on Instagram",
  "contato.titulo": "Let's<br>talk",
  "contato.frase": "About a project, a role, an idea or just a conversation. I reply on any of these channels.",
};
const PT = { titulo: document.title, descricao: document.querySelector('meta[name="description"]')?.content || "" };
let idiomaAtual = document.documentElement.getAttribute("data-idioma") === "en" ? "en" : "pt";
const tx = (v) => (v && typeof v === "object" ? v[idiomaAtual] ?? v.pt : v);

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
const tags = (lista) => el("ul", { class: "tags", "aria-label": tx({ pt: "Tecnologias", en: "Technologies" }) }, lista.map((t) => el("li", {}, t)));
const links = (p) => {
  const box = el("div", { class: "projeto__links" });
  if (p.github) {
    const at = { class: "link-seta", href: p.github.href };
    if (p.github.href === "#") at["data-placeholder"] = p.github.placeholder || "GitHub";
    else { at.target = "_blank"; at.rel = "noopener"; }
    box.append(el("a", at, tx(p.github.rotulo) || tx({ pt: "Código no GitHub", en: "Code on GitHub" }), icone("seta")));
  }
  if (p.demo?.href) box.append(el("a", { class: "link-seta", href: p.demo.href, "data-placeholder": p.demo.placeholder || "demonstração" }, "Ver demonstração", icone("seta")));
  if (p.demo?.indisponivel) box.append(el("span", { class: "link-indisponivel" }, tx(p.demo.indisponivel)));
  return box;
};

function renderProjetos() {
  const alvo = document.querySelector("[data-projetos]");
  if (!alvo) return;
  alvo.replaceChildren();
  const secundarios = el("div", { class: "projetos-grade" });

  for (const p of PROJETOS) {
    if (p.destaque) {
      const vitrine = el("div", { class: "vitrine" },
        p.imagens.map((i, n) => el("img", { src: i.src, alt: tx(i.alt), loading: "lazy", class: "vitrine__img vitrine__img--" + (n + 1), width: i.largura || "1080", height: i.altura || "1350" })));
      const ficha = el("dl", { class: "ficha" }, p.ficha.map(([k, v]) => el("div", {}, el("dt", {}, tx(k)), el("dd", {}, tx(v)))));
      alvo.append(el("article", { class: "projeto-destaque" },
        el("figure", { class: "projeto-destaque__midia" }, vitrine, el("figcaption", {}, tx(p.legenda))),
        el("div", { class: "projeto-destaque__texto" },
          el("h3", { class: "projeto-destaque__nome" },
            el("img", { src: p.logo.escuro, alt: p.nome, width: "220", height: "100", class: "logo-tema-escuro" }),
            el("img", { src: p.logo.claro, alt: "", "aria-hidden": "true", width: "220", height: "100", class: "logo-tema-claro" })),
          el("p", { class: "projeto__descricao" }, tx(p.descricao)),
          ficha, tags(p.tecnologias), links(p))));
    } else {
      secundarios.append(el("article", { class: "projeto" + (p.placeholder ? " projeto--placeholder" : "") },
        el("div", { class: "projeto__midia" }, p.imagem ? el("img", { src: p.imagem.src, alt: p.imagem.alt, loading: "lazy" }) : [icone("selo"), el("span", {}, "Imagem ou preview")]),
        el("h3", { class: "projeto__nome" }, tx(p.nome)),
        el("p", { class: "projeto__descricao" }, tx(p.descricao)),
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

function aplicarIdioma(idioma) {
  idiomaAtual = idioma;
  const raiz = document.documentElement;
  raiz.setAttribute("data-idioma", idioma);
  raiz.lang = idioma === "en" ? "en" : "pt-BR";
  document.querySelectorAll("[data-i18n]").forEach((n) => {
    if (n.dataset.pt === undefined) n.dataset.pt = n.innerHTML;
    n.innerHTML = idioma === "en" ? EN[n.dataset.i18n] ?? n.dataset.pt : n.dataset.pt;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((n) => {
    if (n.dataset.ptAria === undefined) n.dataset.ptAria = n.getAttribute("aria-label");
    n.setAttribute("aria-label", idioma === "en" ? EN[n.dataset.i18nAria] ?? n.dataset.ptAria : n.dataset.ptAria);
  });
  document.title = idioma === "en" ? EN.titulo : PT.titulo;
  document.querySelector('meta[name="description"]')?.setAttribute("content", idioma === "en" ? EN.descricao : PT.descricao);
  document.querySelectorAll("[data-idioma-btn]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.idiomaBtn === idioma)));
  rotularTema();
  renderProjetos();
}

function rotularTema() {
  const claro = document.documentElement.getAttribute("data-tema") === "claro";
  const rotulos = { pt: ["Ativar tema claro", "Ativar tema escuro"], en: ["Switch to light theme", "Switch to dark theme"] };
  document.querySelector("[data-tema-btn]")?.setAttribute("aria-label", rotulos[idiomaAtual][claro ? 1 : 0]);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", claro ? "#F3F1EB" : "#0C0D13");
}

function preferencias() {
  const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  document.querySelector("[data-tema-btn]")?.addEventListener("click", () => {
    const raiz = document.documentElement;
    const claro = raiz.getAttribute("data-tema") !== "claro";
    if (claro) raiz.setAttribute("data-tema", "claro"); else raiz.removeAttribute("data-tema");
    guardar("tema", claro ? "claro" : "escuro");
    rotularTema();
  });
  document.querySelectorAll("[data-idioma-btn]").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.idiomaBtn === idiomaAtual) return;
    guardar("idioma", b.dataset.idiomaBtn);
    aplicarIdioma(b.dataset.idiomaBtn);
  }));
}

aplicarIdioma(idiomaAtual);
preferencias();
navegacao();
placeholders();
animacoesScroll();
document.querySelectorAll("[data-ano]").forEach((n) => (n.textContent = new Date().getFullYear()));
requestAnimationFrame(() => document.documentElement.classList.add("pronto"));
