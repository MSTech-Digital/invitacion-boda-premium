/* ==========================================================================
   Invitación de boda premium · lógica
   No necesitas editar este archivo: todo el contenido vive en config.js.
   MSTech Digital · https://mstech-digital.com
   ========================================================================== */
(function () {
  "use strict";
  const C = window.INVITACION || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Utilidades ---------- */
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (id, cls = "") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const mono = () => (C.novios && C.novios.iniciales) || "";

  /* Fotos: si es Unsplash, pide tamaños optimizados (WebP/AVIF automáticos) */
  function srcFor(src, w) {
    if (!src) return "";
    if (/images\.unsplash\.com/.test(src)) {
      const base = src.split("?")[0];
      return `${base}?auto=format&fit=crop&q=72&w=${w}`;
    }
    return src;
  }
  function picture(src, alt, sizes = "100vw", opts = {}) {
    if (!src) return `<div class="ph is-missing" data-mono="${esc(mono())}"></div>`;
    const isRemote = /images\.unsplash\.com/.test(src);
    const srcset = isRemote ? [480, 800, 1200, 1700].map((w) => `${srcFor(src, w)} ${w}w`).join(", ") : "";
    const pos = opts.pos ? ` style="object-position:${esc(opts.pos)}"` : "";
    return `<div class="ph ${opts.cls || ""}" data-mono="${esc(mono())}" ${opts.reveal ? `data-reveal="${opts.reveal}"` : ""}>
      <img src="${esc(srcFor(src, 1200))}" ${srcset ? `srcset="${srcset}" sizes="${sizes}"` : ""} alt="${esc(alt)}" loading="${opts.eager ? "eager" : "lazy"}" decoding="async"${pos}>
    </div>`;
  }
  function wireImages(root = document) {
    $$("img", root).forEach((img) => {
      if (img.dataset.wired) return;
      img.dataset.wired = 1;
      const ok = () => img.classList.add("is-loaded");
      const bad = () => { img.closest(".ph")?.classList.add("is-missing"); img.remove(); };
      if (img.complete && img.naturalWidth) ok();
      else { img.addEventListener("load", ok, { once: true }); img.addEventListener("error", bad, { once: true }); }
    });
  }
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("is-visible");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("is-visible"), 2400);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); }
    catch { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
    toast("Copiado");
  }

  /* ---------- Colores y textos básicos ---------- */
  function applyTheme() {
    const c = C.colores || {};
    const map = { marfil: "--marfil", papel: "--papel", beige: "--beige", arena: "--arena", dorado: "--dorado", doradoClaro: "--dorado-claro", olivo: "--olivo", olivoOscuro: "--olivo-oscuro", tinta: "--tinta", suave: "--suave" };
    const root = document.documentElement.style;
    Object.entries(map).forEach(([k, v]) => c[k] && root.setProperty(v, c[k]));
    if (Array.isArray(c.cera)) c.cera.forEach((col, i) => root.setProperty(`--wax-${i}`, col));
    if (c.marfil) $('meta[name="theme-color"]')?.setAttribute("content", c.marfil);
    if (C.meta?.titulo) document.title = C.meta.titulo;
    if (C.meta?.descripcion) $('meta[name="description"]')?.setAttribute("content", C.meta.descripcion);

    const binds = { ella: C.novios?.ella, el: C.novios?.el, iniciales: mono(), fechaCorta: C.fechaCorta };
    $$("[data-bind]").forEach((el) => { const v = binds[el.dataset.bind]; if (v) el.textContent = v; });
  }

  /* ---------- Renderizado de secciones ---------- */
  const R = {};

  R.portada = () => {
    const n = C.novios || {}, p = C.portada || {};
    return `<div class="hero">
      <div class="hero__media">${p.foto ? `<img src="${esc(srcFor(p.foto, 1400))}" srcset="${[600, 900, 1400, 2000].map((w) => `${srcFor(p.foto, w)} ${w}w`).join(", ")}" sizes="100vw" alt="${esc(n.ella)} y ${esc(n.el)}" fetchpriority="high" style="object-position:${esc(p.fotoPosicion || "50% 50%")}">` : ""}</div>
      <div class="hero__content">
        <p class="hero__kicker" data-hero="1">${esc(p.antetitulo || "Nos casamos")}</p>
        <h1 class="hero__names" data-hero="2"><span>${esc(n.ella)}</span><span class="amp">&amp;</span><span>${esc(n.el)}</span></h1>
        <p class="hero__date" data-hero="3">${esc(C.fechaCorta || "")}</p>
      </div>
      <a class="hero__scroll" href="#frase" aria-label="Desplazarse"></a>
    </div>`;
  };

  R.frase = () => {
    const f = C.frase; if (!f?.texto) return null;
    return `<div class="sec"><div class="quote" data-reveal>
      <blockquote>${esc(f.texto)}</blockquote>
      ${f.autor ? `<cite>${esc(f.autor)}</cite>` : ""}
      <svg class="sprig" aria-hidden="true"><use href="#olive"/></svg>
    </div></div>`;
  };

  R.cuenta = () => {
    if (!C.fecha) return null;
    return `<div class="sec countdown-sec">
      <div class="sec__head" data-reveal><p class="eyebrow">Falta muy poco</p><h2 class="h-section">Cuenta regresiva</h2></div>
      <div class="countdown" id="countdown" data-reveal>
        <div><b data-cd="d">00</b><span>Días</span></div>
        <div><b data-cd="h">00</b><span>Horas</span></div>
        <div><b data-cd="m">00</b><span>Minutos</span></div>
        <div><b data-cd="s">00</b><span>Segundos</span></div>
      </div>
      <p class="lead" data-reveal>${esc(C.fechaTexto || "")}</p>
      <button class="btn" type="button" id="addCal" data-reveal>${icon("cal")}Guardar en calendario</button>
    </div>`;
  };

  R.historia = () => {
    const h = C.historia; if (!h?.capitulos?.length) return null;
    return `<div class="sec">
      <div class="sec__head" data-reveal><p class="eyebrow">Capítulos</p><h2 class="h-section">${esc(h.titulo || "Nuestra historia")}</h2><svg class="sprig" aria-hidden="true"><use href="#olive"/></svg></div>
      <div class="story">${h.capitulos.map((c) => `
        <article class="chapter">
          <div class="chapter__media" data-reveal>${picture(c.foto, c.titulo, "(min-width:760px) 45vw, 90vw", { reveal: "mask" })}<span class="chapter__year" aria-hidden="true">${esc(c.anio)}</span></div>
          <div class="chapter__body" data-reveal style="--d:.15s"><p class="eyebrow">${esc(c.anio)}</p><h3>${esc(c.titulo)}</h3><p>${esc(c.texto)}</p></div>
        </article>`).join("")}
      </div></div>`;
  };

  R.galeria = () => {
    const g = C.galeria; if (!g?.length) return null;
    return `<div class="sec gallery-sec">
      <div class="sec__head" data-reveal><p class="eyebrow">Momentos</p><h2 class="h-section">Galería</h2></div>
      <div class="gallery">${g.map((f, i) => `<button type="button" data-gi="${i}" aria-label="Ampliar: ${esc(f.alt)}" data-reveal="zoom" style="--d:${(i % 3) * 0.08}s">${picture(f.src, f.alt, "(min-width:760px) 33vw, 50vw")}</button>`).join("")}</div>
    </div>`;
  };

  const mapBtn = (url, light) => url ? `<a class="btn ${light ? "btn--light" : ""}" href="${esc(url)}" target="_blank" rel="noopener">${icon("pin")}Cómo llegar</a>` : `<span class="btn btn--light" aria-disabled="true" style="opacity:.55">Ubicación próximamente</span>`;
  R.evento = () => {
    const items = [["ceremonia", "church"], ["recepcion", "glasses"]].filter(([k]) => C[k]);
    if (!items.length) return null;
    return `<div class="sec event-sec">
      <svg class="sprig-bg" aria-hidden="true"><use href="#olive"/></svg>
      <div class="sec__head" data-reveal><p class="eyebrow">El gran día</p><h2 class="h-section">Celebremos juntos</h2></div>
      <p class="event-date" data-reveal>${esc(C.fechaTexto || "")}</p>
      <div class="events">${items.map(([k, ic], i) => { const e = C[k]; return `
        <article class="event-card" data-reveal style="--d:${i * 0.15}s">
          ${icon(ic, "event-card__icon")}
          <h3>${esc(e.titulo)}</h3>
          <p class="event-card__time">${esc(e.hora)}</p>
          <p class="event-card__place">${esc(e.lugar)}</p>
          <p class="event-card__addr">${esc(e.direccion || "")}</p>
          ${mapBtn(e.mapa, true)}
        </article>`; }).join("")}
      </div></div>`;
  };

  R.itinerario = () => {
    const it = C.itinerario; if (!it?.length) return null;
    return `<div class="sec">
      <div class="sec__head" data-reveal><p class="eyebrow">Programa</p><h2 class="h-section">Itinerario</h2></div>
      <ol class="timeline">${it.map((x, i) => `
        <li data-reveal style="--d:${i * 0.06}s"><time>${esc(x.hora)}</time><span class="tl-dot">${icon(x.icono || "clock")}</span><div><h3>${esc(x.titulo)}</h3>${x.detalle ? `<p>${esc(x.detalle)}</p>` : ""}</div></li>`).join("")}
      </ol></div>`;
  };

  R.vestimenta = () => {
    const v = C.vestimenta; if (!v?.tipo) return null;
    return `<div class="sec dress-sec"><div class="dress">
      <div class="sec__head" data-reveal><p class="eyebrow">Dress code</p><h2 class="h-section">Vestimenta</h2></div>
      <div class="dress__figs" data-reveal>${icon("suit")}${icon("dress")}</div>
      <p class="dress__type" data-reveal>${esc(v.tipo)}</p>
      <p class="dress__desc" data-reveal>${esc(v.descripcion || "")}</p>
      ${v.colores?.length ? `<p class="eyebrow" data-reveal>Paleta sugerida</p><div class="swatches" data-reveal>${v.colores.map((c) => `<span style="background:${esc(c)}"></span>`).join("")}</div>` : ""}
      ${v.nota ? `<p class="dress__note" data-reveal>${esc(v.nota)}</p>` : ""}
    </div></div>`;
  };

  R.regalos = () => {
    const r = C.regalos; if (!r) return null;
    return `<div class="sec">
      <div class="sec__head" data-reveal><p class="eyebrow">Con cariño</p><h2 class="h-section">${esc(r.titulo || "Mesa de regalos")}</h2><p class="lead">${esc(r.intro || "")}</p></div>
      <div class="gifts">${(r.mesas || []).map((m, i) => `
        <article class="gift" data-reveal style="--d:${i * 0.12}s">
          ${icon("gift", "gift__icon")}
          <h3>${esc(m.nombre)}</h3><p>${esc(m.detalle || "")}</p>
          ${m.codigo ? `<button class="gift__code" type="button" data-copy="${esc(m.codigo)}" aria-label="Copiar código ${esc(m.codigo)}">${esc(m.codigo)}${icon("copy")}</button>` : ""}
          <div class="gift__actions">${m.url ? `<a class="btn" href="${esc(m.url)}" target="_blank" rel="noopener">Ver mesa</a>` : ""}</div>
        </article>`).join("")}
      </div>
      ${r.sobres ? `<p class="gifts-note" data-reveal>${icon("mail")} ${esc(r.sobres)}</p>` : ""}
    </div>`;
  };

  R.rsvp = () => {
    const bg = C.galeria?.[1]?.src || C.portada?.foto;
    return `<div class="sec rsvp-sec">
      ${picture(bg, "", "100vw")}
      <div class="rsvp-inner">
        <div data-reveal><p class="eyebrow">R.S.V.P.</p><h2 class="h-section">¿Nos acompañas?</h2></div>
        <p data-reveal>Será un honor compartir este día contigo. Por favor confirma tu asistencia${C.rsvp?.fechaLimite ? ` antes del <strong>${esc(C.rsvp.fechaLimite)}</strong>` : ""}.</p>
        <button class="btn btn--light" type="button" data-open-rsvp data-reveal>${icon("chat")}Confirmar asistencia</button>
      </div></div>`;
  };

  R.pie = () => {
    const cr = C.creditos || { texto: "Diseñado y desarrollado por MSTech Digital", url: "https://mstech-digital.com" };
    return `<div class="footer">
      <p class="footer__mono">${esc(mono())}</p>
      <p class="footer__thanks">Gracias por ser parte de nuestra historia.</p>
      <svg class="sprig" aria-hidden="true"><use href="#olive"/></svg>
      <p class="footer__credit"><a href="${esc(cr.url)}" target="_blank" rel="noopener">${esc(cr.texto)}</a>${C.demo ? `<br><span class="demo-badge">Invitación de demostración</span><br><small>Datos ficticios · Fotografías ilustrativas (Unsplash)</small>` : ""}</p>
    </div>`;
  };

  function render() {
    $$("[data-section]").forEach((sec) => {
      const fn = R[sec.dataset.section];
      const html = fn ? fn() : null;
      if (html == null) { sec.remove(); return; }
      sec.innerHTML = html;
    });
    // Menú
    $("#menuList").innerHTML = $$("[data-menu]").map((s, i) => `<li style="--i:${i}"><a href="#${s.id}">${esc(s.dataset.menu)}</a></li>`).join("");
    wireImages();
  }

  /* ---------- Sobre ---------- */
  function setupIntro() {
    const intro = $("#intro"), env = $("#envelope"), seal = $("#seal");
    let opened = false;
    const open = () => {
      if (opened) return; opened = true;
      if (C.musica?.reproducirAlAbrir !== false) music.play();
      intro.classList.add("is-opening");
      seal.classList.add("is-broken");
      const T = reduceMotion ? [0, 0, 0, 0, 200] : [350, 820, 1250, 2900, 4100];
      setTimeout(() => env.classList.add("is-open"), T[0]);
      setTimeout(() => env.classList.add("flap-behind"), T[1]);
      setTimeout(() => env.classList.add("card-out"), T[2]);
      setTimeout(() => { env.classList.add("card-up"); intro.classList.add("is-leaving"); document.body.classList.add("is-open"); document.body.classList.remove("is-locked"); window.scrollTo(0, 0); }, T[3]);
      setTimeout(() => { intro.remove(); }, T[4]);
    };
    seal.addEventListener("click", open);
    env.addEventListener("click", (e) => { if (!e.target.closest(".seal")) open(); });
  }

  /* ---------- Música ---------- */
  const music = {
    el: null, btn: null, wasPlaying: false,
    init() {
      this.el = $("#bgm"); this.btn = $("#musicBtn");
      if (!C.musica?.archivo) { this.btn.remove(); return; }
      this.el.src = C.musica.archivo; this.el.volume = 0.0;
      this.btn.addEventListener("click", () => (this.el.paused ? this.play() : this.pause()));
      this.el.addEventListener("play", () => this.sync()); this.el.addEventListener("pause", () => this.sync());
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) { this.wasPlaying = !this.el.paused; this.el.pause(); }
        else if (this.wasPlaying) this.play();
      });
    },
    play() {
      if (!this.el?.src) return;
      const p = this.el.play(); if (p?.catch) p.catch(() => {});
      this.fade(0.55);
    },
    pause() { this.fade(0, () => this.el.pause()); },
    fade(to, done) {
      clearInterval(this._f); const step = (to - this.el.volume) / 20;
      this._f = setInterval(() => {
        const v = this.el.volume + step;
        if ((step >= 0 && v >= to) || (step < 0 && v <= to)) { this.el.volume = to; clearInterval(this._f); done && done(); }
        else this.el.volume = Math.max(0, Math.min(1, v));
      }, 50);
    },
    sync() {
      const on = !this.el.paused;
      this.btn.classList.toggle("is-playing", on);
      this.btn.setAttribute("aria-pressed", on);
      this.btn.setAttribute("aria-label", on ? "Pausar música" : "Reproducir música");
      this.btn.title = `${C.musica.titulo || "Música"} — ${C.musica.autor || ""}`;
    },
  };

  /* ---------- Cuenta regresiva ---------- */
  function setupCountdown() {
    const box = $("#countdown"); if (!box) return;
    const target = new Date(C.fecha).getTime();
    const out = { d: $('[data-cd="d"]', box), h: $('[data-cd="h"]', box), m: $('[data-cd="m"]', box), s: $('[data-cd="s"]', box) };
    const pad = (n) => String(n).padStart(2, "0");
    const tick = () => {
      let diff = Math.max(0, target - Date.now());
      if (diff === 0) { box.outerHTML = `<p class="countdown-done">¡Hoy es el gran día!</p>`; clearInterval(iv); return; }
      const d = Math.floor(diff / 864e5); diff -= d * 864e5;
      const h = Math.floor(diff / 36e5); diff -= h * 36e5;
      const m = Math.floor(diff / 6e4); diff -= m * 6e4;
      out.d.textContent = d < 100 ? pad(d) : d; out.h.textContent = pad(h); out.m.textContent = pad(m); out.s.textContent = pad(Math.floor(diff / 1e3));
    };
    const iv = setInterval(tick, 1000); tick();
  }

  /* ---------- Agregar al calendario (.ics) ---------- */
  function setupCalendar() {
    const b = $("#addCal"); if (!b) return;
    b.addEventListener("click", () => {
      const start = new Date(C.fecha), end = new Date(start.getTime() + 9 * 36e5);
      const f = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
      const n = C.novios || {}, place = C.recepcion?.lugar || "";
      const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MSTech Digital//Invitacion//ES", "BEGIN:VEVENT",
        `UID:${f(start)}-boda@mstech-digital.com`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(start)}`, `DTEND:${f(end)}`,
        `SUMMARY:Boda de ${n.ella} & ${n.el}`, `LOCATION:${place}`, `DESCRIPTION:${(C.meta?.descripcion || "").replace(/\n/g, " ")}`,
        "END:VEVENT", "END:VCALENDAR"].join("\r\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
      a.download = "boda.ics"; document.body.appendChild(a); a.click(); a.remove();
    });
  }

  /* ---------- Animaciones al desplazarse ---------- */
  function setupReveal() {
    const els = $$("[data-reveal]");
    if (!("IntersectionObserver" in window) || reduceMotion) { els.forEach((e) => e.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    els.forEach((e) => io.observe(e));
  }

  /* ---------- Menú ---------- */
  function setupMenu() {
    const btn = $("#menuBtn"), menu = $("#menu");
    const set = (open) => {
      btn.setAttribute("aria-expanded", open);
      if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add("is-visible")); document.body.style.overflow = "hidden"; }
      else { menu.classList.remove("is-visible"); document.body.style.overflow = ""; setTimeout(() => (menu.hidden = true), 450); }
    };
    btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => e.key === "Escape" && btn.getAttribute("aria-expanded") === "true" && set(false));
  }

  /* ---------- Lightbox ---------- */
  function setupLightbox() {
    const g = C.galeria || []; if (!g.length) return;
    const lb = $("#lightbox"), img = $("#lbImg"), cap = $("#lbCap");
    let i = 0, x0 = null, last = null;
    const show = (n) => {
      i = (n + g.length) % g.length;
      img.style.opacity = 0;
      const pre = new Image(); pre.src = srcFor(g[i].src, 1700);
      pre.onload = pre.onerror = () => { img.src = pre.src; img.alt = g[i].alt || ""; cap.textContent = g[i].alt || ""; img.style.opacity = 1; };
    };
    const open = (n) => { last = document.activeElement; lb.hidden = false; requestAnimationFrame(() => lb.classList.add("is-visible")); document.body.style.overflow = "hidden"; show(n); $(".lb__close", lb).focus(); };
    const close = () => { lb.classList.remove("is-visible"); document.body.style.overflow = ""; setTimeout(() => (lb.hidden = true), 400); last?.focus(); };
    document.addEventListener("click", (e) => { const b = e.target.closest("[data-gi]"); if (b) open(+b.dataset.gi); });
    lb.addEventListener("click", (e) => {
      const a = e.target.closest("[data-lb]")?.dataset.lb;
      if (a === "close" || e.target === lb) close(); else if (a === "prev") show(i - 1); else if (a === "next") show(i + 1);
    });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1);
    });
    lb.addEventListener("pointerdown", (e) => (x0 = e.clientX));
    lb.addEventListener("pointerup", (e) => { if (x0 == null) return; const dx = e.clientX - x0; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
  }

  /* ---------- Confirmación de asistencia ---------- */
  function setupRSVP() {
    const modal = $("#rsvpModal"), form = $("#rsvpForm"), r = C.rsvp || {};
    const max = Number.isFinite(+r.maxAcompanantes) ? +r.maxAcompanantes : 4;
    const out = $("#guests"), stepForm = $('[data-step="form"]', modal), stepPrev = $('[data-step="preview"]', modal);
    let guests = 0, last = null;
    $("#rsvpDeadline").textContent = r.fechaLimite ? `Agradeceremos tu respuesta antes del ${r.fechaLimite}.` : "";
    const upd = () => {
      out.textContent = guests;
      $('[data-step-btn="-1"]').disabled = guests <= 0; $('[data-step-btn="1"]').disabled = guests >= max;
      if (max === 0) $("#guestsField").hidden = true;
    };
    $$("[data-step-btn]").forEach((b) => b.addEventListener("click", () => { guests = Math.max(0, Math.min(max, guests + +b.dataset.stepBtn)); upd(); }));
    form.addEventListener("change", () => $("#guestsField").classList.toggle("is-disabled", form.asiste.value === "no"));
    upd();

    const open = () => { last = document.activeElement; modal.hidden = false; requestAnimationFrame(() => modal.classList.add("is-visible")); document.body.style.overflow = "hidden"; setTimeout(() => form.nombre.focus({ preventScroll: true }), 450); };
    const close = () => { modal.classList.remove("is-visible"); document.body.style.overflow = ""; setTimeout(() => { modal.hidden = true; stepForm.hidden = false; stepPrev.hidden = true; }, 500); last?.focus(); };
    document.addEventListener("click", (e) => { if (e.target.closest("[data-open-rsvp]")) open(); });
    $$("[data-close]", modal).forEach((b) => b.addEventListener("click", close));
    document.addEventListener("keydown", (e) => e.key === "Escape" && !modal.hidden && close());

    let message = "";
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameField = form.nombre.closest(".field"), name = form.nombre.value.trim().replace(/\s+/g, " ");
      nameField.classList.toggle("has-error", name.length < 3);
      if (name.length < 3) { form.nombre.focus(); return; }
      const yes = form.asiste.value === "si", n = C.novios || {}, msg = form.mensaje.value.trim();
      const lines = [
        `*Confirmación de asistencia*`,
        `Boda de ${n.ella} & ${n.el}`,
        `${C.fechaTexto || ""}`, ``,
        `Nombre: ${name}`,
        `Asistencia: ${yes ? "Sí asistiré" : "No podré asistir"}`,
      ];
      if (yes) lines.push(`Acompañantes: ${guests}`, `Total de personas: ${guests + 1}`);
      if (msg) lines.push(``, `Mensaje para los novios:`, `"${msg}"`);
      message = lines.join("\n");
      const num = String(r.whatsapp || "").replace(/\D/g, "");
      $("#waPreview").textContent = message;
      $("#waLink").href = num ? `https://wa.me/${num}?text=${encodeURIComponent(message)}` : `https://wa.me/?text=${encodeURIComponent(message)}`;
      $("#demoNote").hidden = !(C.demo || !num);
      stepForm.hidden = true; stepPrev.hidden = false; $(".modal__panel", modal).scrollTop = 0;
    });
    $("#copyMsg").addEventListener("click", () => copy(message));
    $("#editMsg").addEventListener("click", () => { stepPrev.hidden = true; stepForm.hidden = false; });
  }

  function setupCopy() {
    document.addEventListener("click", (e) => { const b = e.target.closest("[data-copy]"); if (b) copy(b.dataset.copy); });
  }

  /* ---------- Inicio ---------- */
  function init() {
    applyTheme();
    render();
    music.init();
    setupIntro(); setupMenu(); setupCountdown(); setupCalendar(); setupReveal();
    setupLightbox(); setupRSVP(); setupCopy();
    const heroImg = $(".hero__media img");
    if (heroImg) { const ok = () => heroImg.classList.add("is-loaded"); heroImg.complete ? ok() : heroImg.addEventListener("load", ok); heroImg.addEventListener("error", ok); }
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
