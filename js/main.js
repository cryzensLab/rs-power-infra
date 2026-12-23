/* =========================================================
   RS Power and Infra — site scripts
   ========================================================= */

/* ---------- Site settings: edit these ---------- */
const CONFIG = {
  // WhatsApp number with country code, digits only, e.g. "919876543210".
  // Leave empty to keep the WhatsApp button in demo mode.
  whatsappNumber: "918670157597",
  whatsappMessage: "Hi RS Power and Infra, I'd like to enquire about your services.",
  email: "rspowerandinfra@gmail.com",
};

/* ---------- Icon sprite (used as <svg class="i"><use href="#i-name"/></svg>) ---------- */
const ICONS = {
  sun: '<circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/><g stroke-width="1.6"><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/><path d="M8 2.3l.8 2.2M15.2 19.5l.8 2.2M2.3 16l2.2-.8M19.5 8.8l2.2-.8M2.3 8l2.2.8M19.5 15.2l2.2.8M8 21.7l.8-2.2M15.2 4.5l.8-2.2"/></g>',
  "arrow-right": '<path d="M5 12h14M13 6l6 6-6 6"/>',
  "arrow-up-right": '<path d="M7 17L17 7M8 7h9v9"/>',
  "chevron-down": '<path d="M6 9l6 6 6-6"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>',
  play: '<path d="M7 5l12 7-12 7z" fill="currentColor" stroke="none"/>',
  droplet: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  lamp: '<path d="M12 21V9M8 21h8M7 9h10l-2-5H9z"/><path d="M12 13h.01"/>',
  panel: '<rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="9.5" cy="7" r="1.6"/><circle cx="14.5" cy="7" r="1.6"/><path d="M8 12h8M8 15h8M8 18h5"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  handshake: '<path d="M11 17l2 2a1.4 1.4 0 0 0 2-2"/><path d="M14 14l2.5 2.5a1.4 1.4 0 0 0 2-2L15 11"/><path d="M2 11l5-5 4 2 2-1 4 0 5 5"/><path d="M2 11l3 3 1-1M22 11l-3.5 3.5"/><path d="M9 11l2-2 2 2"/><path d="M6 14l2 2a1.4 1.4 0 0 0 2-2"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  leaf: '<path d="M5 21c0-9 6-15 16-16-1 10-7 16-16 16z"/><path d="M5 21l8-8"/>',
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2"/>',
  factory: '<path d="M3 21V10l6 4V10l6 4V5h6v16z"/><path d="M7 17h2M12 17h2M17 17h2"/>',
  battery: '<rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  wifi: '<path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1"/>',
  snowflake: '<path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M10 4l2 2 2-2M10 20l2-2 2 2M4 10l2 2-2 2M20 10l-2 2 2 2"/>',
  fan: '<circle cx="12" cy="12" r="2.2"/><path d="M12 9.8C12 6 14.5 3.5 17 4.5s2 4.5-2.8 6.3"/><path d="M14.2 12c3.8 0 6.3 2.5 5.3 5s-4.5 2-6.3-2.8"/><path d="M12 14.2c0 3.8-2.5 6.3-5 5.3s-2-4.5 2.8-6.3"/><path d="M9.8 12C6 12 3.5 9.5 4.5 7s4.5-2 6.3 2.8"/>',
  toggle: '<rect x="2" y="7" width="20" height="10" rx="5"/><circle cx="16" cy="12" r="3" fill="currentColor" stroke="none"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><path d="M6 10h3l1.5-2 2 4 1.5-2h4"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  split: '<path d="M4 4v16M12 4v16M20 4v16"/><path d="M4 9h8M12 15h8"/>',
  gauge: '<path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4-6"/>',
  grid: '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9.3h18M3 14.6h18M9 4v16M15 4v16"/>',
  box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  "check-circle": '<circle cx="12" cy="12" r="9.5"/><path d="M7.5 12l3 3 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  rupee: '<path d="M7 4h11M7 9h11M8 4c6 0 6 10 0 10H7l8 7"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 7l3 3"/>',
  doc: '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  whatsapp: '<path fill="currentColor" stroke="none" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.5 9.5 0 0 1-4.84-1.33l-.35-.21-3.6.94.96-3.5-.23-.36A9.46 9.46 0 0 1 2.5 12 9.54 9.54 0 0 1 12.04 2.5 9.5 9.5 0 0 1 21.5 12c0 5.26-4.27 9.5-9.46 9.5zm8.08-17.62A11.4 11.4 0 0 0 12.04.5C5.7.5.55 5.65.55 12c0 2.03.53 4 1.53 5.75L.5 23.5l5.9-1.55A11.43 11.43 0 0 0 12.04 23.5c6.34 0 11.5-5.15 11.5-11.5 0-3.07-1.2-5.96-3.42-8.12z"/>',
  facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 10v7"/>',
};

(function injectSprite() {
  const symbols = Object.entries(ICONS)
    .map(([name, body]) => `<symbol id="i-${name}" viewBox="0 0 24 24">${body}</symbol>`)
    .join("");
  const holder = document.createElement("div");
  holder.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">${symbols}</svg>`;
  document.body.prepend(holder.firstChild);
})();

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

/* PM Surya Ghar central subsidy (indicative). Used by the subsidy selector and the calculator.
   Check these against pmsuryaghar.gov.in before going live. */
const SUBSIDY = {
  // homes: ₹30,000/kW for the first 2 kW, ₹18,000/kW for the next 1 kW, capped at 3 kW (₹78,000)
  home: (kw) => 30000 * Math.min(kw, 2) + 18000 * Math.min(Math.max(kw - 2, 0), 1),
  // housing societies (common facilities): ₹18,000/kW, up to 500 kW
  society: (kw) => 18000 * Math.min(kw, 500),
};

function toast(msg) {
  let t = $(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    t.setAttribute("role", "status");
    document.body.appendChild(t);
  }
  t.innerHTML = `<svg class="i"><use href="#i-check-circle"/></svg><span>${msg}</span>`;
  requestAnimationFrame(() => t.classList.add("is-show"));
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("is-show"), 3600);
}

function openWhatsApp(message) {
  if (!CONFIG.whatsappNumber) {
    toast("WhatsApp chat is coming soon. Please call or email us meanwhile.");
    return;
  }
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message || CONFIG.whatsappMessage)}`;
  window.open(url, "_blank", "noopener");
}

/* Split text into words / chars for reveal animations */
function splitText(el) {
  const mode = el.dataset.split || "words";
  const words = el.textContent.trim().split(/\s+/);
  el.setAttribute("aria-label", el.textContent.trim());
  el.innerHTML = words
    .map((w) => {
      if (mode === "chars") {
        const chars = [...w].map((c) => `<span class="c" aria-hidden="true"><span class="ci">${c}</span></span>`).join("");
        return `<span class="w" aria-hidden="true" style="overflow:visible">${chars}</span>`;
      }
      return `<span class="w" aria-hidden="true"><span class="wi">${w}</span></span>`;
    })
    .join(" ");
}

/* ---------- Header ---------- */
function initHeader() {
  const header = $(".header");
  if (!header) return;
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 40);
    header.classList.toggle("is-hidden", y > 400 && y > lastY && !document.body.classList.contains("no-scroll"));
    lastY = y;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- Header dropdown (Solar sub-pages) ---------- */
function initNavDrop() {
  const drops = $$(".nav-drop");
  if (!drops.length) return;
  const close = (except) => drops.forEach((d) => {
    if (d === except) return;
    d.classList.remove("is-open");
    $(".nav-drop__toggle", d)?.setAttribute("aria-expanded", "false");
  });
  drops.forEach((d) => {
    const toggle = $(".nav-drop__toggle", d);
    toggle.addEventListener("click", (e) => {
      // with a mouse the menu opens on hover, so a click goes to the Solar page;
      // on touch screens the first tap opens the menu instead
      if (canHover) return;
      e.preventDefault();
      const open = !d.classList.contains("is-open");
      close(d);
      d.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    d.addEventListener("mouseenter", () => canHover && toggle.setAttribute("aria-expanded", "true"));
    d.addEventListener("mouseleave", () => canHover && toggle.setAttribute("aria-expanded", "false"));
    d.addEventListener("focusin", () => toggle.setAttribute("aria-expanded", "true"));
    d.addEventListener("focusout", (e) => {
      if (!d.contains(e.relatedTarget)) {
        d.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  });
  document.addEventListener("click", (e) => { if (!e.target.closest(".nav-drop")) close(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const open = drops.find((d) => d.classList.contains("is-open") || d.contains(document.activeElement));
      close();
      if (open) $(".nav-drop__toggle", open)?.focus();
    }
  });
  window.addEventListener("scroll", () => close(), { passive: true });
}

/* ---------- Mobile drawer menu (injected once so all 9 pages stay in sync) ---------- */
function injectMobileMenu() {
  const headerInner = $(".header--nav .header__inner");
  if (!headerInner || $("#mobile-menu")) return;
  const page = location.pathname.split("/").pop() || "index.html";
  const cur = (href) => (page === href ? ' aria-current="page"' : "");

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "menu-btn header__burger";
  btn.setAttribute("data-menu-open", "");
  btn.setAttribute("aria-label", "Open menu");
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "mobile-menu");
  btn.innerHTML = '<span class="menu-btn__lines" aria-hidden="true"><span></span><span></span><span></span></span>';
  headerInner.appendChild(btn);

  const drawer = document.createElement("div");
  drawer.className = "menu";
  drawer.id = "mobile-menu";
  drawer.setAttribute("role", "dialog");
  drawer.setAttribute("aria-modal", "true");
  drawer.setAttribute("aria-label", "Site navigation");
  drawer.setAttribute("aria-hidden", "true");
  drawer.innerHTML = `
    <div class="container">
      <div class="menu__top">
        <a href="index.html" class="logo-slot" aria-label="RS Power and Infra home"><img class="logo-img" src="assets/logo/logo.png" width="1000" height="465" alt="RS Power and Infra" /></a>
        <button type="button" class="menu__close" data-menu-close aria-label="Close menu"><span>Close</span><svg class="i"><use href="#i-close"/></svg></button>
      </div>
      <div class="menu__body">
        <nav aria-label="Mobile navigation">
          <ul class="menu__links menu__links--mobile">
            <li><a href="index.html"${cur("index.html")}>Home</a></li>
            <li>
              <a href="solar.html">Solar</a>
              <ul class="menu__sub">
                <li><a href="solar-residential.html"${cur("solar-residential.html")}>Residences</a></li>
                <li><a href="solar.html"${cur("solar.html")}>Corporates &amp; Industries</a></li>
                <li><a href="solar-water-pump.html"${cur("solar-water-pump.html")}>Solar Water Pump</a></li>
                <li><a href="solar-rural.html"${cur("solar-rural.html")}>Rural Energy Access</a></li>
              </ul>
            </li>
            <li><a href="control-panels.html"${cur("control-panels.html")}>Control Panels</a></li>
            <li><a href="building-automation.html"${cur("building-automation.html")}>Building Automation</a></li>
            <li><a href="about.html"${cur("about.html")}>About</a></li>
            <li><a href="contact.html"${cur("contact.html")}>Contact</a></li>
          </ul>
        </nav>
        <div class="menu__info">
          <div><h4>Call us</h4><a href="tel:+918670157597">+91 8670157597</a></div>
          <div><h4>Email</h4><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></div>
        </div>
      </div>
    </div>`;
  document.body.appendChild(drawer);
}

/* ---------- Full screen menu ---------- */
function initMenu() {
  const menu = $(".menu");
  if (!menu) return;
  const burgers = $$("[data-menu-open]");
  let lastTrigger = null;
  const open = (e) => {
    lastTrigger = e?.currentTarget || burgers[0];
    burgers.forEach((b) => { b.classList.add("is-open"); b.setAttribute("aria-expanded", "true"); });
    const delay = reduceMotion ? 0 : 280;
    setTimeout(() => {
      menu.classList.add("is-open");
      menu.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      window.__lenis?.stop();
      $("[data-menu-close]", menu)?.focus();
    }, delay);
  };
  let closing = false;
  const close = () => {
    if (!menu.classList.contains("is-open") || closing) return;
    closing = true;
    const LINKS_OUT = reduceMotion ? 0 : 520;
    const PANEL_SHRINK = reduceMotion ? 0 : 900;
    menu.classList.add("is-closing");
    setTimeout(() => {
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      window.__lenis?.start();
    }, LINKS_OUT);
    setTimeout(() => {
      burgers.forEach((b) => { b.classList.remove("is-open"); b.setAttribute("aria-expanded", "false"); });
      lastTrigger?.focus();
    }, LINKS_OUT + (reduceMotion ? 0 : 300));
    setTimeout(() => {
      menu.classList.remove("is-closing");
      closing = false;
    }, LINKS_OUT + PANEL_SHRINK);
  };
  burgers.forEach((b) => b.addEventListener("click", open));
  $$("[data-menu-close]", menu).forEach((b) => b.addEventListener("click", close));
  $$("a[href]", menu).forEach((a) => a.addEventListener("click", close));
  document.addEventListener("keydown", (e) => e.key === "Escape" && close());
}

/* ---------- WhatsApp buttons ---------- */
function initWhatsApp() {
  $$("[data-whatsapp]").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openWhatsApp(btn.dataset.whatsapp || "");
    })
  );
  const float = $(".wa-float");
  if (float) {
    setTimeout(() => float.classList.add("show-tip"), 4000);
    setTimeout(() => float.classList.remove("show-tip"), 8000);
  }
}

/* ---------- Product cards: whole card is tappable ---------- */
function initProductCards() {
  $$(".pr-card").forEach((card) => {
    const link = $(".pr-card__link", card);
    if (!link) return;
    card.style.cursor = "pointer";
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      link.click();
    });
  });
}

/* ---------- Hero slideshow ---------- */
function initHeroSlides() {
  const hero = $(".hero");
  const slides = $$(".hero__slide");
  const dotsWrap = $(".hero__dots");
  const dots = $$(".hero__dots button:not(.hero__pause)");
  const pauseBtn = $(".hero__pause");
  if (slides.length < 2) return;
  let i = 0;
  let timer;
  let paused = false;
  const lines = $$(".hero__tagline span");

  const syncAria = () => {
    lines.forEach((l, k) => l.setAttribute("aria-hidden", String(k !== i % lines.length)));
    dots.forEach((d, k) => {
      if (k === i) d.setAttribute("aria-current", "true");
      else d.removeAttribute("aria-current");
    });
    if (pauseBtn) {
      pauseBtn.setAttribute("aria-pressed", String(paused));
      pauseBtn.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
      const use = $("use", pauseBtn);
      if (use) use.setAttribute("href", paused ? "#i-play" : "#i-pause");
    }
    dotsWrap?.classList.toggle("is-paused", paused);
  };

  const syncVideos = () => {
    slides.forEach((s, k) => {
      if (s.tagName !== "VIDEO") return;
      if (k === i && !paused) {
        if (s.preload === "none") s.preload = "auto";
        s.play().catch(() => {});
      } else {
        s.pause();
      }
    });
  };

  const show = (n) => {
    const next = (n + slides.length) % slides.length;
    if (next === i) return;
    const prevIdx = i;
    // keep the outgoing slide underneath while the new one wipes in
    slides.forEach((s) => s.classList.remove("is-prev"));
    slides[prevIdx].classList.add("is-prev");
    slides[prevIdx].classList.remove("is-active");
    void slides[next].offsetWidth; // restart the wipe animation
    slides[next].classList.add("is-active");
    // swap the headline in step with the slide using keyframes (no transition snap)
    if (lines.length) {
      const out = lines[prevIdx % lines.length];
      const incoming = lines[next % lines.length];
      out.classList.remove("is-active");
      out.classList.remove("is-leaving");
      void out.offsetWidth;
      out.classList.add("is-leaving");
      setTimeout(() => { if (!out.classList.contains("is-active")) out.classList.remove("is-leaving"); }, 1050);
      incoming.classList.remove("is-leaving");
      incoming.classList.remove("is-active");
      void incoming.offsetWidth;
      incoming.classList.add("is-active");
    }
    i = next;
    if (slides[i].tagName === "VIDEO" && !paused) {
      if (slides[i].preload === "none") slides[i].preload = "auto";
      slides[i].play().catch(() => {});
    }
    setTimeout(() => {
      if (prevIdx !== i && !slides[prevIdx].classList.contains("is-active") && slides[prevIdx].tagName === "VIDEO") {
        slides[prevIdx].pause();
      }
    }, 2500);
    dots.forEach((d, k) => {
      d.classList.remove("is-active");
      if (k === i) { void d.offsetWidth; d.classList.add("is-active"); } // restart the progress fill
    });
    syncAria();
  };

  const stop = () => clearInterval(timer);
  const play = () => {
    stop();
    if (!paused) timer = setInterval(() => show(i + 1), 7500);
  };

  dots.forEach((d, k) => d.addEventListener("click", () => { show(k); play(); }));
  pauseBtn?.addEventListener("click", () => {
    paused = !paused;
    syncAria();
    syncVideos();
    play();
  });

  syncAria();
  syncVideos();
  play();
}

/* ---------- PM Surya Ghar subsidy selector ---------- */
function initSubsidy() {
  const root = $("[data-subsidy]");
  if (!root) return;
  const out = $("[data-subsidy-out]", root);
  const bar = $("[data-subsidy-bar]", root);
  const max = SUBSIDY.home(3);
  let current = max;
  $$("[data-kw]", root).forEach((btn) =>
    btn.addEventListener("click", () => {
      $$("[data-kw]", root).forEach((b) => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-checked", b === btn); });
      const to = SUBSIDY.home(Number(btn.dataset.kw));
      bar.style.setProperty("--w", (to / max) * 100 + "%");
      if (hasGsap && !reduceMotion) {
        const o = { v: current };
        gsap.to(o, { v: to, duration: 0.9, ease: "power3.out", onUpdate: () => (out.textContent = inr(o.v)) });
      } else out.textContent = inr(to);
      current = to;
    })
  );
}

/* ---------- Building automation demo: tap tiles to switch devices ---------- */
function initBADemo() {
  const root = $("[data-ba-demo]");
  if (!root) return;
  const tiles = $$(".tile", root);
  const scenes = $$("[data-ba-scene]", root);
  const count = $("[data-ba-count]", root);
  const power = $("[data-ba-power]", root);
  const isWorkState = () => tiles.every((t) => t.classList.contains("is-on") === (t.dataset.sceneWork === "true"));
  const isOffState = () => tiles.every((t) => !t.classList.contains("is-on"));
  const update = () => {
    const on = tiles.filter((t) => t.classList.contains("is-on"));
    const kw = on.reduce((sum, t) => sum + (parseFloat(t.dataset.watts) || 0), 0) / 1000;
    count.textContent = `${on.length} on`;
    power.textContent = `${kw.toFixed(1)} kW`;
    const workActive = isWorkState();
    const offActive = isOffState();
    scenes.forEach((b) => {
      const active = b.dataset.baScene === "work" ? workActive : offActive;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
  };
  const set = (tile, state) => {
    tile.classList.toggle("is-on", state);
    tile.setAttribute("aria-pressed", String(state));
  };
  tiles.forEach((t) => t.addEventListener("click", () => { set(t, !t.classList.contains("is-on")); update(); }));
  scenes.forEach((b) =>
    b.addEventListener("click", () => {
      const work = b.dataset.baScene === "work";
      tiles.forEach((t) => set(t, work && t.dataset.sceneWork === "true"));
      update();
    })
  );
  update();
}

/* ---------- Solar calculator ---------- */
function initCalculator() {
  const form = $("#calc-form");
  if (!form) return;
  const bill = $("#bill", form);
  const range = $("#bill-range", form);
  const property = $("#property", form);
  const roof = $("#roof", form);

  const out = {
    score: $("[data-out=score]"),
    bar: $(".score__bar"),
    savings: $("[data-out=savings]"),
    size: $("[data-out=size]"),
    cost: $("[data-out=cost]"),
    payback: $("[data-out=payback]"),
    co2: $("[data-out=co2]"),
  };

  const syncRange = () => {
    const p = ((range.value - range.min) / (range.max - range.min)) * 100;
    range.style.setProperty("--p", p + "%");
  };
  range.addEventListener("input", () => { bill.value = range.value; syncRange(); });
  bill.addEventListener("input", () => {
    range.value = Math.min(Math.max(bill.value, range.min), range.max);
    syncRange();
  });

  const tariffs = { home: 8, shop: 10, factory: 9, society: 8 };
  const roofScore = { flat: 94, sloped: 86, metal: 82, ground: 90 };

  const animateNum = (el, to, fmt) => {
    const from = parseFloat(el.dataset.v || 0);
    el.dataset.v = to;
    if (!hasGsap || reduceMotion) { el.textContent = fmt(to); return; }
    const o = { v: from };
    gsap.to(o, { v: to, duration: 1.2, ease: "power3.out", onUpdate: () => (el.textContent = fmt(o.v)) });
  };

  // quiet: while the user is still typing, skip a too-low bill without flagging it
  const calc = (quiet = false) => {
    const b = Math.max(0, parseFloat(bill.value) || 0);
    const field = bill.closest(".field");
    if (b < 300) { if (!quiet) field.classList.add("has-error"); return; }
    field.classList.remove("has-error");

    const type = property.value;
    const tariff = tariffs[type] || 8;
    const units = b / tariff;                                   // monthly units consumed
    const kw = Math.min(500, Math.max(1, Math.round((units / 120) * 2) / 2)); // ~120 units / kW / month in India
    const generation = kw * 120;
    const savings = Math.min(b * 0.9, generation * tariff);
    const perKw = kw <= 3 ? 60000 : kw <= 10 ? 55000 : 48000;
    const gross = kw * perKw;
    const subsidy = SUBSIDY[type] ? SUBSIDY[type](kw) : 0;     // PM Surya Ghar (indicative)
    const net = Math.max(0, gross - subsidy);
    const payback = savings > 0 ? net / (savings * 12) : 0;
    const score = Math.min(99, roofScore[roof.value] + (kw >= 3 ? 2 : 0));
    const co2 = (generation * 12 * 0.82) / 1000;

    animateNum(out.score, score, (v) => Math.round(v));
    out.bar.style.strokeDashoffset = 427.3 * (1 - score / 100);
    animateNum(out.savings, savings, inr);
    animateNum(out.size, kw, (v) => v.toFixed(1) + " kW");
    animateNum(out.cost, net, inr);
    animateNum(out.payback, payback, (v) => v.toFixed(1) + " yrs");
    animateNum(out.co2, co2, (v) => v.toFixed(1) + " t");
  };

  // update as the bill is typed or the slider is dragged, once input pauses
  let liveTimer;
  const calcLive = () => { clearTimeout(liveTimer); liveTimer = setTimeout(() => calc(true), 350); };

  form.addEventListener("submit", (e) => { e.preventDefault(); clearTimeout(liveTimer); calc(); });
  [property, roof].forEach((s) => s.addEventListener("change", () => calc()));
  [bill, range].forEach((el) => el.addEventListener("input", calcLive));
  syncRange();

  // run once the section is visible
  const io = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) { calc(); io.disconnect(); }
  }, { threshold: 0.3 });
  io.observe($(".result"));
}

/* ---------- FAQ ---------- */
function initFaq() {
  $$(".faq-item").forEach((item) => {
    const q = $(".faq-q", item);
    q.addEventListener("click", () => {
      const open = item.classList.contains("is-open");
      $$(".faq-item.is-open").forEach((x) => { x.classList.remove("is-open"); $(".faq-q", x).setAttribute("aria-expanded", "false"); });
      if (!open) { item.classList.add("is-open"); q.setAttribute("aria-expanded", "true"); }
    });
  });
}

/* ---------- Contact form ---------- */
function initContactForm() {
  const form = $("#contact-form");
  if (!form) return;
  const card = form.closest(".form-card");
  const serviceEl = $("#c-service", form);
  const propEl = $("#c-property", form);
  const billWrap = $("[data-solar-only]", form);
  const billEl = $("#c-bill", form);
  const summaryEl = $("[data-form-summary]", card);
  const sendWa = $("[data-send-wa]", card);
  const sendMail = $("[data-send-mail]", card);
  const resetBtn = $("[data-form-reset]", card);

  const serviceMap = {
    "solar-commercial": "Solar – Commercial / Industrial",
    "solar-home": "Solar – Home / Housing society",
    "solar-supply": "Solar Products – Supply / Distribution",
    "solar-pump": "Solar Water Pump",
    "solar-rural": "Solar for Rural / Off-grid",
    "control-panels": "Electrical Control Panels",
    "bms": "Building Automation – BMS",
    "smart-lighting": "Building Automation – Smart lighting",
    "building-automation": "Building Automation – BMS",
  };
  const propertyMap = {
    factory: "Factory / Industry",
    commercial: "Commercial / Office",
    institutional: "Institutional / Educational",
    society: "Housing Society",
    home: "Home",
    farm: "Farm / Agriculture",
  };
  const billPlaceholders = {
    "Factory / Industry": "e.g. 150000",
    "Commercial / Office": "e.g. 50000",
    "Institutional / Educational": "e.g. 40000",
    "Housing Society": "e.g. 80000",
    "Home": "e.g. 3000",
    "Farm / Agriculture": "e.g. 10000",
  };

  const syncBillField = () => {
    if (!billWrap || !serviceEl) return;
    const isNonSolar = /^(Electrical Control Panels|Building Automation)/.test(serviceEl.value);
    billWrap.hidden = isNonSolar;
    if (billEl && propEl) {
      billEl.placeholder = billPlaceholders[propEl.value] || "e.g. 150000";
    }
  };

  // Prefill dropdowns from URL query params (e.g. contact.html?service=bms&property=commercial)
  const params = new URLSearchParams(location.search);
  const qsService = params.get("service");
  const qsProp = params.get("property");
  if (serviceEl && qsService && serviceMap[qsService]) serviceEl.value = serviceMap[qsService];
  if (propEl && qsProp && propertyMap[qsProp]) propEl.value = propertyMap[qsProp];
  serviceEl?.addEventListener("change", syncBillField);
  propEl?.addEventListener("change", syncBillField);
  syncBillField();

  const rules = {
    name: (v) => v.trim().length >= 2 || "Please enter your name",
    phone: (v) => /^(?:\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s\-()]/g, "")) || "Enter a valid 10-digit Indian mobile number",
    email: (v) => !v || /^\S+@\S+\.\S+$/.test(v) || "Enter a valid email",
    service: (v) => !!v || "Select what you need",
    property: (v) => !!v || "Select a property type",
    bill: (v) => !v || Number(v) >= 0 || "Bill amount cannot be negative",
  };
  const check = (input) => {
    const rule = rules[input.name];
    if (!rule || input.closest("[hidden]")) {
      input.removeAttribute("aria-invalid");
      return true;
    }
    const res = rule(input.value);
    const field = input.closest(".field");
    const valid = res === true;
    field.classList.toggle("has-error", !valid);
    input.setAttribute("aria-invalid", String(!valid));
    const err = $(".field__err", field);
    if (err) err.textContent = valid ? "" : res;
    return valid;
  };
  $$("input, select, textarea", form).forEach((el) => el.addEventListener("blur", () => check(el)));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fields = $$("input, select, textarea", form);
    const results = fields.map((el) => ({ el, ok: check(el) }));
    const firstBad = results.find((r) => !r.ok);
    if (firstBad) {
      firstBad.el.focus();
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    const lines = [
      `Name: ${d.name}`,
      `Phone: ${d.phone}`,
      d.email ? `Email: ${d.email}` : null,
      `Service: ${d.service}`,
      `Property: ${d.property}`,
      !billWrap?.hidden && d.bill ? `Monthly bill: ₹${d.bill}` : null,
      d.message ? `Message: ${d.message}` : null,
    ].filter(Boolean);
    const summary = lines.join("\n");
    const waMsg = `New enquiry\n${summary}`;

    if (summaryEl) summaryEl.textContent = summary;
    if (sendWa && CONFIG.whatsappNumber) {
      sendWa.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(waMsg)}`;
    }
    if (sendMail) {
      const subject = `RSPI Enquiry — ${d.service}`;
      sendMail.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(waMsg)}`;
    }
    // Keep form values intact until the user actually chooses WhatsApp or Email and clicks Reset
    card.classList.add("is-sent");
    $(".form-success", card)?.focus();
  });

  resetBtn?.addEventListener("click", () => {
    card.classList.remove("is-sent");
    $("#c-name", form)?.focus();
  });
}

/* ---------- Magnetic buttons ---------- */
function initMagnetic() {
  if (!canHover || reduceMotion) return;
  $$(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.3;
      const y = (e.clientY - r.top - r.height / 2) * 0.4;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener("mouseleave", () => (el.style.transform = ""));
  });
}

/* ---------- Tilt cards ---------- */
function initTilt() {
  if (!canHover || reduceMotion) return;
  $$("[data-tilt]").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
    });
    el.addEventListener("mouseleave", () => (el.style.transform = ""));
  });
}

/* ---------- Loader (non-blocking: immediate first paint) ---------- */
function runLoader(onDone) {
  $(".loader")?.remove();
  $(".page-wipe")?.remove();
  try { sessionStorage.removeItem("rs-wipe"); } catch (e) {}
  document.documentElement.classList.remove("is-arriving");
  onDone();
}

/* ---------- GSAP scroll animations ---------- */
function initAnimations() {
  $$("[data-split]").forEach(splitText);
  if (!hasGsap || reduceMotion) return null;
  gsap.registerPlugin(ScrollTrigger);
  let heroTl = null;

  // Hero intro (paused until the loader lifts)
  const hero = $(".hero, .page-hero");
  if (hero) {
    const tl = (heroTl = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } }));
    // fromTo with explicit end values so a re-init (e.g. ScrollTrigger refresh) can't lock elements hidden
    tl.fromTo(".header", { y: -40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, clearProps: "transform,opacity,visibility" })
      .fromTo($$(".ci, .wi", $("[data-hero-title]", hero) || hero).slice(0, 80), { yPercent: 115 }, { yPercent: 0, duration: 1.2, stagger: 0.035 }, 0.1)
      .fromTo($$("[data-hero-fade]", hero), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.12 }, 0.4);
    // single-image heroes get a GSAP zoom-in; the home slideshow zooms via CSS
    const still = $(".hero__bg img:not(.hero__slide)", hero);
    if (still) tl.fromTo(still, { scale: 1.25 }, { scale: 1, duration: 2.2, ease: "power3.out" }, 0);

    // scroll parallax on hero
    gsap.to($(".hero__bg", hero), {
      yPercent: 12, scale: 1.08, ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
    });
    const title = $("[data-hero-title]", hero);
    if (title) gsap.to(title, { yPercent: -30, autoAlpha: 0.2, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
  }

  // Split headings (outside hero)
  $$("[data-split]").forEach((el) => {
    if (el.closest(".hero, .page-hero")) return;
    gsap.fromTo($$(".wi, .ci", el), { yPercent: 115 }, {
      yPercent: 0, duration: 1.1, ease: "power4.out", stagger: el.dataset.split === "chars" ? 0.02 : 0.05,
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });

  // Fade up
  $$("[data-reveal]").forEach((el) => {
    gsap.fromTo(el, { y: 50, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 1.1, ease: "power3.out", delay: parseFloat(el.dataset.reveal) || 0,
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });

  // Staggered children
  $$("[data-stagger]").forEach((el) => {
    gsap.fromTo(el.children, { y: 50, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", stagger: 0.1,
      // drop the inline transform once revealed so CSS hover lifts still work
      clearProps: "transform",
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  });

  // Clip-path image reveal + inner parallax
  $$("[data-clip]").forEach((el) => {
    gsap.fromTo(el,
      { clipPath: "inset(12% 10% 12% 10% round 40px)" },
      { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.5, ease: "power3.inOut", scrollTrigger: { trigger: el, start: "top 85%" },
        onComplete: () => (el.style.clipPath = "") }
    );
    const img = $("img", el);
    if (img) gsap.fromTo(img, { yPercent: -8 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // Parallax elements
  $$("[data-speed]").forEach((el) => {
    gsap.to(el, { y: () => parseFloat(el.dataset.speed) * 100, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // Counters
  $$("[data-count]").forEach((el) => {
    const to = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.decimals || 0, 10);
    const o = { v: 0 };
    el.textContent = (0).toFixed(dec);
    gsap.to(o, {
      v: to, duration: 2, ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 90%" },
      onUpdate: () => (el.textContent = o.v.toFixed(dec)),
    });
  });

  // Timeline line (about page)
  const line = $(".timeline__line span");
  if (line) {
    gsap.to(line, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 60%", scrub: true } });
    $$(".step").forEach((s) => {
      const wide = window.innerWidth > 760;
      gsap.fromTo($(".step__card", s), { x: wide ? (s.matches(":nth-child(even)") ? 60 : -60) : 0, y: wide ? 0 : 40, autoAlpha: 0 }, { x: 0, y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: s, start: "top 85%" } });
      gsap.fromTo($(".step__dot", s), { scale: 0 }, { scale: 1, duration: 0.6, ease: "back.out(2)", scrollTrigger: { trigger: s, start: "top 80%" } });
    });
  }

  // CTA mouse parallax
  const cta = $(".cta");
  if (cta && canHover) {
    const img = $(".cta__img", cta);
    const badge = $(".spin-badge", cta);
    cta.addEventListener("mousemove", (e) => {
      const r = cta.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(img, { x: x * 30, y: y * 30, rotate: x * 4, duration: 1, ease: "power3.out" });
      gsap.to(badge, { x: x * -40, y: y * -40, duration: 1, ease: "power3.out" });
    });
    cta.addEventListener("mouseleave", () => gsap.to([img, badge], { x: 0, y: 0, rotate: 0, duration: 1 }));
  }

  // refresh once images load
  window.addEventListener("load", () => ScrollTrigger.refresh());
  return heroTl;
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.remove("no-js");
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (!location.hash) window.scrollTo(0, 0);
  if (reduceMotion) document.documentElement.classList.add("reduced");
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  initHeader();
  injectMobileMenu();
  initMenu();
  initNavDrop();
  initWhatsApp();
  initProductCards();
  initHeroSlides();
  initSubsidy();
  initBADemo();
  initCalculator();
  initFaq();
  initContactForm();
  initMagnetic();
  initTilt();

  // build splits + timelines behind the loader, then play the hero intro as it lifts
  const heroTl = initAnimations();
  runLoader(() => heroTl && heroTl.play());
});
