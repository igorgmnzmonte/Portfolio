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

  // Dock: som de "xilofone" ao passar pelos ícones (Web Audio, sem arquivos).
  // Navegadores só liberam áudio depois do primeiro clique/tecla na página.
  const soundBtn = document.querySelector(".dock__sound");
  const NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]; // pentatônica de Dó
  let soundOn = true;
  try { soundOn = localStorage.getItem("sound") !== "off"; } catch (_) {}
  let ctx = null;

  const getCtx = () => {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  };
  const unlock = () => { if (soundOn) getCtx(); };
  window.addEventListener("pointerdown", unlock, { once: true });
  window.addEventListener("keydown", unlock, { once: true });

  function pop(freq) {
    if (!soundOn || !ctx || ctx.state !== "running") return;
    const t = ctx.currentTime;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, t);
    out.gain.exponentialRampToValueAtTime(0.07, t + 0.004);
    out.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    out.connect(ctx.destination);

    const body = ctx.createOscillator(); // nota principal, com leve queda de tom ("pop")
    body.type = "sine";
    body.frequency.setValueAtTime(freq * 1.35, t);
    body.frequency.exponentialRampToValueAtTime(freq, t + 0.03);
    body.connect(out);

    const shine = ctx.createOscillator(); // harmônico curto para o brilho
    const shineGain = ctx.createGain();
    shine.type = "triangle";
    shine.frequency.setValueAtTime(freq * 2, t);
    shineGain.gain.setValueAtTime(0.35, t);
    shineGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    shine.connect(shineGain).connect(out);

    body.start(t); shine.start(t);
    body.stop(t + 0.18); shine.stop(t + 0.08);
  }

  items.filter((it) => it.matches("a")).forEach((it, i) => {
    const play = () => pop(NOTES[i % NOTES.length]);
    it.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" || e.pointerType === "pen") play(); });
    it.addEventListener("focus", () => { if (it.matches(":focus-visible")) play(); });
  });

  if (soundBtn) {
    const sync = () => soundBtn.setAttribute("aria-pressed", String(soundOn));
    sync();
    soundBtn.addEventListener("click", () => {
      soundOn = !soundOn;
      try { localStorage.setItem("sound", soundOn ? "on" : "off"); } catch (_) {}
      sync();
      if (soundOn) { getCtx(); setTimeout(() => pop(NOTES[2]), 30); }
    });
  }

  if (!("IntersectionObserver" in window)) return;

  // Seção ativa no dock
  const links = items.filter((it) => it.matches("a[href^='#']"));
  const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((i) => i.classList.remove("is-active"));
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
