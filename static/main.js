// Interações do portfólio: barra com borda ao rolar, luz no hero,
// dock com ampliação estilo macOS, seção ativa e revelar ao rolar.
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  // Barra superior ganha borda depois do topo
  const bar = document.querySelector(".bar");
  const onScroll = () => bar.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Luz que segue o cursor no hero
  const hero = document.querySelector(".hero");
  if (hero && finePointer && !reduce) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--sx", `${e.clientX - r.left}px`);
      hero.style.setProperty("--sy", `${e.clientY - r.top}px`);
    });
  }

  // Dock: ampliação dos ícones perto do cursor
  const dock = document.querySelector(".dock");
  const items = [...document.querySelectorAll(".dock__item")];
  if (dock && finePointer && !reduce) {
    dock.addEventListener("pointermove", (e) => {
      items.forEach((it) => {
        const r = it.getBoundingClientRect();
        const d = Math.abs(e.clientX - (r.left + r.width / 2));
        const s = 1 + Math.max(0, 1 - d / 120) * 0.35;
        it.style.setProperty("--s", s.toFixed(3));
      });
    });
    dock.addEventListener("pointerleave", () => items.forEach((it) => it.style.setProperty("--s", 1)));
  }

  if (!("IntersectionObserver" in window)) return;

  // Seção ativa no dock
  const byId = new Map(items.map((a) => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        items.forEach((i) => i.classList.remove("is-active"));
        byId.get(e.target.id)?.classList.add("is-active");
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  byId.forEach((_, id) => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });

  // Item ativo na lista de experiências
  const xpLinks = [...document.querySelectorAll(".xp__list a")];
  const xpSpy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        xpLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${e.target.id}`));
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  document.querySelectorAll(".job").forEach((j) => xpSpy.observe(j));

  // Revelar ao rolar
  if (!reduce) {
    const targets = document.querySelectorAll(".band .card, .section__head, .skillgroup, .portrait, .about__grid > div");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((t) => {
      t.classList.add("reveal");
      io.observe(t);
    });
  }
})();
