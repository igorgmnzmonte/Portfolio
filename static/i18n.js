// Idiomas do portfólio. O HTML já vem em inglês (padrão);
// aqui ficam só as traduções em português.
//   data-i18n="chave"                 → troca o conteúdo (innerHTML) do elemento
//   data-i18n-attr="atrib:chave;..."  → troca atributos (aria-label, alt, href…)
// Escolha: ?lang=pt|en na URL > preferência salva > inglês.
(() => {
  const PT = {
    _title: "Igor Monte — Engenharia de Software",
    _desc: "Portfólio de Igor Monte: estudante de Engenharia de Software no IFPB em busca de estágio em front-end, back-end, full stack ou QA.",

    skip: "Pular para o conteúdo",
    logoLabel: "Igor Monte, voltar ao topo",
    loc: "João Pessoa, PB",
    langLabel: "Idioma",
    cvBar: 'Currículo PDF <span aria-hidden="true">↓</span>',
    cvBtn: "Currículo ↓",
    cvFile: "curriculo-igor-monte-pt.pdf",

    eyebrow: "Disponível para estágio · 2026",
    lede: 'Estudante de <strong>Engenharia de Software</strong> no IFPB que já colocou aplicação web em produção. Procuro estágio em <strong>front-end, back-end, full stack ou QA</strong>.',
    ctaProjects: 'Ver projetos <span aria-hidden="true">→</span>',
    ctaTalk: "Falar comigo",
    noteTalk: "← bora conversar!",
    stkNow: "Agora",
    stkRole: "Pesquisador no InovaAF",
    stkProd: "Em produção",

    photoAlt: "Igor Monte sorrindo, de camisa polo preta e crachá, em evento no IFPB",
    photoNote: "esse sou eu :)",
    aboutEyebrow: "01 — Sobre",
    aboutTitle: "Um pé no código, outro no negócio.",
    aboutLede: "Sou graduando em Engenharia de Software no IFPB e técnico em Comércio. Gosto de entender o processo e quem vai usar antes de escrever a primeira linha.",
    aboutNotes:
      "<p>Hoje sou <strong>estudante extensionista pelo IFPB</strong> e <strong>pesquisador do InovaAF</strong>, por meio da <strong>FEESC</strong>, onde estou sendo treinado para somar à equipe de QA. Também coloquei no ar um sistema de reservas planejado para o próprio IFPB, do banco de dados à interface.</p>" +
      "<p>Busco <strong>estágio</strong> para contribuir com equipes ágeis e evoluir na construção de soluções escaláveis.</p>",
    facts:
      "<li><span>Curso</span>Eng. de Software · 3º período</li>" +
      "<li><span>Previsão</span>2029</li>" +
      "<li><span>Idiomas</span>Português · Inglês intermediário</li>",

    skillsEyebrow: "02 — Arsenal",
    skillsTitle: "Com o que eu construo.",
    skLang: "Linguagens",
    skBack: "Back-end &amp; Dados",
    skTest: "Testes &amp; Qualidade",
    skTools: "Ferramentas",
    skFound: "Fundamentos",
    skFoundList:
      "<li>Engenharia de Requisitos</li><li>Banco de Dados I</li><li>POO com Java</li><li>Redes de Computadores</li>" +
      "<li>Gestão de Processos de Negócio</li><li>Estrutura de Dados</li><li>UML</li>",
    skMethods: "Métodos",

    xpEyebrow: "03 — Experiência",
    xpTitle: "Por onde já passei.",
    j1When: "<span>11/2026 — Atual</span><span>João Pessoa, PB</span>",
    j1Role: "Pesquisador Extensionista",
    j1Points:
      "<li>Estudante extensionista pelo <strong>IFPB</strong> e pesquisador do projeto <strong>InovaAF</strong>, com vínculo pela <strong>FEESC</strong>.</li>" +
      "<li>Em formação para integrar a <strong>equipe de QA</strong>: planejamento de testes, automação e validação de requisitos.</li>",
    j1Chips: "<li>QA</li><li>Testes</li><li>Pesquisa</li>",
    j2When: "<span>07/2026 — Atual</span><span>Empresa Júnior IFPB</span>",
    j2Role: "Membro da Equipe de Projetos",
    j2Points:
      "<li>Desenvolvimento e gestão de <strong>projetos tecnológicos para clientes reais</strong>, com Scrum e Kanban.</li>" +
      "<li>Levantamento de requisitos e conversa com <em>stakeholders</em> para entender regras de negócio e planejar entregas.</li>" +
      "<li>Atuação também no <strong>comercial</strong>: prospecção e crescimento da empresa.</li>",
    j2Chips: "<li>Scrum</li><li>Kanban</li><li>Requisitos</li>",
    j3When: "<span>04/2025 — 09/2025</span><span>Operação Mercado Livre</span>",
    j3Role: "Jovem Aprendiz · Suporte Operacional",
    j3Org: "AeC Centro de Contatos",
    j3Points:
      "<li>Suporte especializado na operação <strong>PDD</strong> (Ponto de Entrega e Devolução), com foco em logística reversa e <em>last mile</em>.</li>" +
      "<li>Uso diário de <strong>CRM</strong> e ferramentas operacionais para rastrear, diagnosticar e resolver incidentes.</li>" +
      "<li>Priorização de chamados e comunicação entre clientes, motoristas e centros de distribuição.</li>",
    j4Role: "Estagiário de Atendimento",
    j4Points:
      "<li>Atendimento direto ao cliente e resolução ágil de problemas em ambiente multifuncional.</li>" +
      "<li>Escuta ativa, gestão de prioridades e adaptabilidade sob pressão.</li>",

    workEyebrow: "04 — Projetos",
    workTitle: "Quatro coisas que valem abrir.",
    live: "Ver no ar",
    more: "Ver mais",
    less: "Ver menos",
    repo: "Repositório",
    moreGh: "Todos os meus repositórios",
    wmtOpenLabel: "Abrir o WorthMyTime",
    wmtAlt: "Home do WorthMyTime: calculadora de preços em horas de trabalho com detalhamento de financiamento",
    wmtExtAlt: "Popup da extensão do WorthMyTime para Chrome",
    wmtSticker: "Projeto pessoal",
    wmtIndex: "03 / 2026 · Front-end · Zero dependências",
    wmtSub: "Calculadora que mostra quantas horas, dias ou meses de trabalho custam uma compra, um financiamento ou as suas assinaturas: <strong>o seu tempo</strong>.",
    wmtPoints:
      "<li>Converte qualquer preço em tempo de trabalho, a partir do seu salário e escala reais (5x2, 6x1, 12x36).</li>" +
      "<li>Simulador de financiamento com <strong>juros compostos (Tabela Price)</strong>, mostrando quantos meses de trabalho vão só para os juros.</li>" +
      "<li>Compara compras e controla assinaturas, revelando quantos dias de trabalho por ano elas consomem.</li>" +
      "<li><strong>Extensão para Chrome (v2.0)</strong> que mostra o custo em tempo ao lado de cada preço na Amazon, Mercado Livre, Shopee e AliExpress.</li>",
    chipExt: "Extensão Chrome",
    extRepo: "Extensão Chrome",
    poryAlt: "Home do Porygon Lab: grade de Pokémon com busca, filtro por tipo e favoritos",
    siraOpenLabel: "Abrir o SIRA em produção",
    siraAlt: "Tela de login do SIRA, sistema de reservas do IFPB",
    siraSticker: "No ar",
    siraSub: "Sistema de Reserva de Salas e Equipamentos do IFPB, em produção.",
    siraPoints:
      "<li>Controle de acesso <strong>RBAC</strong>, <strong>2FA (TOTP)</strong> e fluxo de reservas com <em>hold</em> temporário.</li>" +
      "<li>Central de Notificações e Painel de KPIs com agregação via <strong>RPCs no Supabase Postgres</strong>.</li>" +
      "<li><strong>CI/CD</strong> com GitHub Actions e Husky; testes unitários, BDD com Cucumber, E2E com Playwright e WCAG 2.2 AA.</li>",
    ggOpenLabel: "Abrir o site do GlyphGrab",
    ggAlt: "Site do GlyphGrab: um terminal remoto com uma linha de erro selecionada e a notificação Texto copiado",
    ggSticker: "Open source",
    ggIndex: "02 / 2026 · Desktop · Windows e Linux",
    ggSub: "App de bandeja que copia texto de qualquer ponto da tela com OCR: abas do Guacamole, VMs e consoles remotos onde o <strong>Ctrl+C está bloqueado</strong>.",
    ggPoints:
      "<li><strong>OCR offline</strong> com tesseract.js em inglês e português: sem nuvem e sem telemetria.</li>" +
      "<li>Captura de tela por plataforma: Windows, <strong>Wayland</strong> (Hyprland, KDE, GNOME) e X11, em monitores com escalas diferentes.</li>" +
      "<li><strong>Electron</strong> endurecido (isolamento de contexto, sandbox); testes e um <strong>CI</strong> que gera o .exe, o .AppImage e o .pacman a cada release.</li>",
    ggDownload: "Baixar",
    poryOpenLabel: "Abrir o repositório do Porygon Lab",
    porySticker: "1º período!",
    poryIndex: "04 / 2026 · Full Stack · 1º período",
    porySub: "Pokédex e gerenciamento de times. Meu primeiro sistema completo, feito ainda no <strong>1º período</strong> do curso.",
    poryPoints:
      "<li>Arquitetura em camadas com <strong>Flask</strong>, <strong>SQLAlchemy</strong> e ingestão de CSVs.</li>" +
      "<li>Login com sessões e rotas protegidas, favoritos e CRUD de times com regras de negócio.</li>" +
      "<li>Busca e filtragem em tempo real em JavaScript puro; requisitos modelados com casos de uso (UML).</li>",

    restEyebrow: "05 — O resto",
    restTitle: "Formação e certificações.",
    eduTitle: "Formação",
    eduList:
      "<li><strong>Bacharelado em Engenharia de Software</strong><span>IFPB · 3º período · previsão 2029</span></li>" +
      "<li><strong>Técnico em Comércio</strong><span>ECIT João Roberto Borges de Souza · 2024</span></li>",
    certTitle: "Certificações",
    certList:
      "<li><strong>Fundamentos de Python para Data Science (64h)</strong><span>Data Science Academy · 93% · 2026</span></li>" +
      "<li><strong>Linux Essentials</strong><span>NDG / Cisco Networking Academy · 2026</span></li>",

    contactEyebrow: "06 — Contato",
    contactTitle: "Vamos construir algo.",
    contactLede: "Aberto a estágio em front-end, back-end, full stack ou QA. Respondo rápido.",

    toTop: "Voltar ao topo",
    footLoc: "Igor Monte · João Pessoa, PB",
    footThanks: "Obrigado por rolar até aqui :)",

    dockLabel: "Seções",
    dHome: "Início",
    dAbout: "Sobre",
    dSkills: "Arsenal",
    dXp: "Experiência",
    dWork: "Projetos",
    dContact: "Contato",
    dSound: "Som",
    soundLabel: "Sons ao passar o mouse",
  };

  const root = document.documentElement;
  const meta = document.querySelector('meta[name="description"]');

  // Guarda o inglês original de cada elemento/atributo para poder voltar
  const EN = { _title: document.title, _desc: meta?.content };
  const textNodes = [...document.querySelectorAll("[data-i18n]")];
  const attrNodes = [...document.querySelectorAll("[data-i18n-attr]")];
  const parseAttrs = (el) =>
    el.dataset.i18nAttr.split(";").map((p) => p.split(":").map((s) => s.trim()));

  textNodes.forEach((el) => { EN[el.dataset.i18n] ??= el.innerHTML; });
  attrNodes.forEach((el) => parseAttrs(el).forEach(([attr, key]) => { EN[key] ??= el.getAttribute(attr); }));

  function apply(lang) {
    const dict = lang === "pt" ? PT : EN;
    const t = (k) => dict[k] ?? EN[k];
    textNodes.forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
    attrNodes.forEach((el) => parseAttrs(el).forEach(([attr, key]) => el.setAttribute(attr, t(key))));
    root.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = t("_title");
    if (meta) meta.content = t("_desc");
    document.querySelectorAll("[data-set-lang]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.setLang === lang))
    );
  }

  const fromUrl = new URLSearchParams(location.search).get("lang");
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (_) {}
  const initial = ["pt", "en"].includes(fromUrl) ? fromUrl : saved === "pt" ? "pt" : "en";
  if (initial !== "en") apply(initial);

  document.querySelectorAll("[data-set-lang]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const lang = btn.dataset.setLang;
      apply(lang);
      try { localStorage.setItem("lang", lang); } catch (_) {}
      const url = new URL(location.href);
      url.searchParams.delete("lang");
      history.replaceState(null, "", url);
    })
  );
})();
