// Dizionario traduzioni interfaccia (IT / EN)
const I18N = {
  it: {
    skip_link: "Salta al contenuto principale",
    nav_home: "Home",
    nav_sentieri: "Sentieri",
    nav_scheda: "Dettagli",
    hero_eyebrow: "COLLINA DI TORINO // PIEMONTE",
    hero_title: "Tracciati MTB sui crinali sopra Torino.",
    hero_desc: "Rilievi sul campo, dislivelli e punti di rifornimento idrico tra Superga, il Parco della Maddalena e l'Eremo di Camaldoli.",
    spec_area: "AREA",
    spec_area_val: "COLLINA TORINESE",
    spec_settori: "SETTORI",
    spec_settori_val: "03 MACRO-AREE",
    spec_percorsi: "PERCORSI",
    spec_percorsi_val: "08 TRACCIATI",
    spec_dislivelli: "DISLIVELLI",
    btn_esplora: "Esplora Mappa e Sentieri",
    btn_schede: "Apri Schede Tecniche",
    sec_settori: "Settori della Collina",
    z1_title: "Collina di Superga",
    z1_desc: "Versante nord-orientale: boschi fitti, crinali panoramici verso le Alpi e discese tecniche su radici.",
    z2_title: "Parco della Maddalena",
    z2_desc: "Singletrack scorrevoli tra Torino e Pecetto, salite regolari e fondi misti.",
    z3_title: "Eremo e Pino Torinese",
    z3_desc: "Castagneti, collegamenti verso la Strada Panoramica e giri ad anello impegnativi.",
    sec_evidenza: "Sentieri in evidenza",
    loading_evidenza: "Caricamento sentieri in evidenza...",
    footer_left: "TRAIL LAB — COLLINA DI TORINO",
    footer_right: "Mappe © OpenStreetMap contributors (ODbL) • POI © Wikipedia (CC BY-SA 4.0)",
    // Pagina Sentieri
    sentieri_title: "Esplora i Sentieri",
    sentieri_sub: "Filtra gli itinerari per settore o difficoltà tecnica e individua i punti di partenza.",
    lbl_zona: "Settore collinare",
    opt_tutte_zone: "Tutte le zone",
    lbl_diff: "Difficoltà tecnica",
    opt_tutte_diff: "Tutte le difficoltà",
    opt_facile: "Facile",
    opt_medio: "Medio",
    opt_difficile: "Difficile",
    btn_reset: "Azzera filtri",
    mappa_gen_title: "Mappa Punti di Partenza",
    elenco_title: "Elenco Itinerari",
    tracciati_unit: "TRACCIATI",
    loading_sentieri: "Caricamento sentieri...",
    // Pagina Dettaglio
    det_page_title: "Scheda Tecnica Sentiero",
    det_page_sub: "Dati altimetrici del tracciato e punti di interesse nel raggio di 3 km.",
    lbl_seleziona: "Seleziona tracciato",
    btn_mappa_gen: "Mappa generale",
    loading_elenco: "Seleziona un tracciato...",
    loading_dettaglio: "Seleziona un tracciato dal menu in alto per visualizzarne dettagli, mappa e punti di interesse.",
    met_distanza: "Distanza",
    met_dislivello: "Dislivello",
    met_lat: "Latitudine",
    met_lng: "Longitudine",
    note_tecniche: "Note tecniche sul tracciato",
    morfologia_settore: "Morfologia del settore",
    mappa_loc_title: "Partenza e Punti di Interesse",
    fontanelle_title: "Punti di Interesse (3 km)",
    attesa_coord: "In attesa delle coordinate del sentiero..."
  },
  en: {
    skip_link: "Skip to main content",
    nav_home: "Home",
    nav_sentieri: "Trails",
    nav_scheda: "Details",
    hero_eyebrow: "TURIN HILLS // PIEDMONT",
    hero_title: "MTB Trails on the ridges above Turin.",
    hero_desc: "Field surveys, elevation profiles and drinking water fountains across Superga, Maddalena Park and Eremo di Camaldoli.",
    spec_area: "AREA",
    spec_area_val: "TURIN HILLS",
    spec_settori: "SECTORS",
    spec_settori_val: "03 MACRO-AREAS",
    spec_percorsi: "ROUTES",
    spec_percorsi_val: "08 TRAILS",
    spec_dislivelli: "ELEVATION",
    btn_esplora: "Explore Map & Trails",
    btn_schede: "Open Technical Sheets",
    sec_settori: "Hill Sectors",
    z1_title: "Superga Hill",
    z1_desc: "North-eastern slope: dense woods, panoramic ridges facing the Alps and technical root descents.",
    z2_title: "Maddalena Park",
    z2_desc: "Flowy singletracks between Turin and Pecetto, steady climbs and mixed terrain.",
    z3_title: "Eremo & Pino Torinese",
    z3_desc: "Chestnut woods, links toward Strada Panoramica and demanding loop rides.",
    sec_evidenza: "Featured Trails",
    loading_evidenza: "Loading featured trails...",
    footer_left: "TRAIL LAB — TURIN HILLS",
    footer_right: "Maps © OpenStreetMap contributors (ODbL) • POI © Wikipedia (CC BY-SA 4.0)",
    // Trails page
    sentieri_title: "Explore Trails",
    sentieri_sub: "Filter routes by hill sector or technical difficulty and locate trailheads on the map.",
    lbl_zona: "Hill sector",
    opt_tutte_zone: "All sectors",
    lbl_diff: "Technical difficulty",
    opt_tutte_diff: "All difficulties",
    opt_facile: "Easy",
    opt_medio: "Intermediate",
    opt_difficile: "Hard",
    btn_reset: "Reset filters",
    mappa_gen_title: "Trailheads Map",
    elenco_title: "Routes Directory",
    tracciati_unit: "TRAILS",
    loading_sentieri: "Loading trails...",
    // Detail page
    det_page_title: "Trail Technical Sheet",
    det_page_sub: "Route elevation data and points of interest within a 3 km radius.",
    lbl_seleziona: "Select trail",
    btn_mappa_gen: "Overview map",
    loading_elenco: "Select a trail...",
    loading_dettaglio: "Select a trail from the menu above to view its details, map and points of interest.",
    met_distanza: "Distance",
    met_dislivello: "Elevation",
    met_lat: "Latitude",
    met_lng: "Longitude",
    note_tecniche: "Technical route notes",
    morfologia_settore: "Sector morphology",
    mappa_loc_title: "Trailhead & Points of Interest",
    fontanelle_title: "Points of Interest (3 km)",
    attesa_coord: "Waiting for trail coordinates..."
  }
};

window.TrailUI = {
  getLang() {
    return localStorage.getItem("traillab_lang") || "it";
  },
  getTheme() {
    return localStorage.getItem("traillab_theme") || "dark";
  },
  applyTheme(theme, disableTransitions = false) {
    const root = document.documentElement;
    if (disableTransitions) root.classList.add("theme-switching");

    if (theme === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }
    localStorage.setItem("traillab_theme", theme);

    document.querySelectorAll("[data-theme-opt]").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.themeOpt === theme);
    });

    if (disableTransitions) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => root.classList.remove("theme-switching"));
      });
    }
  },
  applyLang(lang) {
    document.documentElement.setAttribute("lang", lang);
    localStorage.setItem("traillab_lang", lang);

    const dict = I18N[lang] || I18N.it;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-lang-opt]").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.langOpt === lang);
    });

    window.dispatchEvent(new CustomEvent("traillab:langchange", { detail: { lang } }));
  },
  init() {
    this.applyTheme(this.getTheme(), false);
    this.applyLang(this.getLang());

    document.querySelectorAll(".js-theme-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = this.getTheme() === "dark" ? "light" : "dark";
        this.applyTheme(next, true);
      });
    });

    document.querySelectorAll(".js-lang-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = this.getLang() === "it" ? "en" : "it";
        this.applyLang(next);
      });
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  window.TrailUI.init();

  if (!window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const cursor = document.createElement("div");
  cursor.className = "custom-cursor";
  cursor.setAttribute("aria-hidden", "true");
  document.body.appendChild(cursor);

  let mouseX = -100;
  let mouseY = -100;
  let isVisible = false;
  let isHovering = false;
  let isPressed = false;
  let rafId = null;

  const flushPosition = () => {
    cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    rafId = null;
  };

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!isVisible) {
      isVisible = true;
      cursor.style.opacity = "1";
    }
    if (rafId === null) rafId = requestAnimationFrame(flushPosition);
  }, { passive: true });

  document.addEventListener("mousedown", () => {
    if (!isPressed) {
      isPressed = true;
      cursor.classList.add("is-pressed");
    }
  }, { passive: true });

  document.addEventListener("mouseup", () => {
    if (isPressed) {
      isPressed = false;
      cursor.classList.remove("is-pressed");
    }
  }, { passive: true });

  document.addEventListener("mouseover", (e) => {
    const nextHover = Boolean(e.target.closest("a, button, select, .sector-card"));
    if (nextHover !== isHovering) {
      isHovering = nextHover;
      cursor.classList.toggle("is-hovering", isHovering);
    }
  }, { passive: true });

  document.addEventListener("mouseleave", () => {
    isVisible = false;
    cursor.style.opacity = "0";
  }, { passive: true });
});