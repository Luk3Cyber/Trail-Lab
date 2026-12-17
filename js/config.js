// Configurazione Supabase
const SUPABASE_URL = "https://mufpawrjyseoyvhfrbfn.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_whXmi444sl41SemUrdTS5A_wdu5PgWi";

// Traduzioni EN per settori e sentieri (chiave = nome originale in IT su Supabase)
const ZONE_EN = {
  "Collina di Superga": {
    nome: "Superga Hill",
    descrizione: "North-eastern slope characterized by dense woods, panoramic ridges facing the Alps and technical descents on packed dirt and roots."
  },
  "Parco della Maddalena": {
    nome: "Maddalena Park",
    descrizione: "Natural area between Turin and Pecetto with a dense network of flowy singletracks, steady climbs and mixed terrain."
  },
  "Eremo e Pino Torinese": {
    nome: "Eremo & Pino Torinese",
    descrizione: "Central area of the hills with trails immersed in chestnut woods, fast sections and links toward Strada Panoramica."
  }
};

const SENTIERI_EN = {
  "Sentiero 29 - Discesa del Parco": {
    nome: "Trail 29 - Park Descent",
    descrizione: "Classic enduro trail descending from the Basilica of Superga toward Sassi. Features tight switchbacks, natural root drops and steep sections requiring solid bike control."
  },
  "Anello di Pian del Lot": {
    nome: "Pian del Lot Loop",
    descrizione: "Loop route on wide dirt roads and smooth forest floor, ideal for beginners or training rides without exposed sections."
  },
  "Cresta di Reaglie - Pian Gambino": {
    nome: "Reaglie Ridge - Pian Gambino",
    descrizione: "Steady climb in the woods followed by a flowy singletrack with short punches and compact surface, fun in every season."
  },
  "Singletrack del Faro della Vittoria": {
    nome: "Faro della Vittoria Singletrack",
    descrizione: "Starting near Colle della Maddalena overlooking the city. Alternates fast woodland stretches with short loose gravel sections."
  },
  "Val Pattonera Trail": {
    nome: "Val Pattonera Trail",
    descrizione: "Technical and demanding descent in the Val Pattonera valley, characterized by off-camber turns, water ruts and tight passages between trees."
  },
  "Traversata Maddalena - San Vito": {
    nome: "Maddalena - San Vito Traverse",
    descrizione: "Panoramic itinerary on forest tracks and wide trails connecting the park to the San Vito slope, with gentle gradients throughout."
  },
  "Sentiero dell'Eremo - Valle Ceppi": {
    nome: "Eremo Trail - Valle Ceppi",
    descrizione: "Varied route winding around the Eremo di Camaldoli down toward Valle Ceppi, with natural terrain covered in leaves and loose stones."
  },
  "Anello della Panoramica e Monte Capra": {
    nome: "Panoramica & Monte Capra Loop",
    descrizione: "Complete and demanding loop both physically and technically, featuring steep climbs and a fast descent rich in natural berms."
  }
};

window.TrailAPI = {
  async fetchTable(endpoint) {
    if (!SUPABASE_URL.startsWith("http") || !SUPABASE_ANON_KEY || SUPABASE_ANON_KEY.includes("INSERISCI")) {
      throw new Error("Configurazione Supabase mancante in js/config.js");
    }

    const headers = {
      apikey: SUPABASE_ANON_KEY,
      "Content-Type": "application/json"
    };

    if (SUPABASE_ANON_KEY.startsWith("eyJ")) {
      headers.Authorization = `Bearer ${SUPABASE_ANON_KEY}`;
    }

    const response = await fetch(`${SUPABASE_URL}/rest/v1/${endpoint}`, { headers });

    if (!response.ok) {
      throw new Error(`Errore HTTP ${response.status} durante il caricamento dati`);
    }

    return await response.json();
  },

  escapeHTML(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  },

  getLang() {
    return window.TrailUI ? window.TrailUI.getLang() : "it";
  },

  translateZoneName(nome) {
    if (this.getLang() === "en" && ZONE_EN[nome]) {
      return ZONE_EN[nome].nome;
    }
    return nome;
  },

  translateZoneDesc(nome, desc) {
    if (this.getLang() === "en" && ZONE_EN[nome]) {
      return ZONE_EN[nome].descrizione;
    }
    return desc;
  },

  translateTrail(sentiero) {
    if (this.getLang() === "en" && SENTIERI_EN[sentiero.nome]) {
      return {
        nome: SENTIERI_EN[sentiero.nome].nome,
        descrizione: SENTIERI_EN[sentiero.nome].descrizione
      };
    }
    return {
      nome: sentiero.nome,
      descrizione: sentiero.descrizione
    };
  },

  formatDifficolta(diff) {
    const lang = this.getLang();
    const d = (diff || "").trim().toLowerCase();
    if (lang === "en") {
      if (d === "facile") return "Easy";
      if (d === "medio" || d === "media") return "Intermediate";
      if (d === "difficile") return "Hard";
    }
    return diff;
  },

  getBadgeClass(diff) {
    const d = (diff || "").trim().toLowerCase();
    if (d === "facile") return "badge badge-facile";
    if (d === "medio" || d === "media") return "badge badge-medio";
    return "badge badge-difficile";
  },

  renderTrailCard(sentiero) {
    const lang = this.getLang();
    const zonaOriginale = sentiero.zone ? sentiero.zone.nome : "Collina di Torino";
    const zonaNome = this.translateZoneName(zonaOriginale);
    const t = this.translateTrail(sentiero);
    const btnLabel = lang === "en" ? "Details" : "Dettagli";

    return `
      <article class="glass-panel trail-card">
        <div>
          <div class="trail-card-top">
            <div>
              <span class="trail-zone">${this.escapeHTML(zonaNome)}</span>
              <h3>${this.escapeHTML(t.nome)}</h3>
            </div>
            <span class="${this.getBadgeClass(sentiero.difficolta)}">
              ${this.escapeHTML(this.formatDifficolta(sentiero.difficolta))}
            </span>
          </div>
          <p class="trail-desc" style="margin-top: 0.85rem;">
            ${this.escapeHTML(t.descrizione)}
          </p>
        </div>

        <div>
          <div class="trail-metrics">
            <span>DIST: <strong>${sentiero.lunghezza_km} km</strong></span>
            <span>${lang === "en" ? "ELEV" : "DISL"}: <strong>+${sentiero.dislivello_m} m</strong></span>
          </div>
          <a href="dettaglio.html?id=${sentiero.id}" class="btn btn-secondary" style="width: 100%; margin-top: 1rem;">
            ${btnLabel}
          </a>
        </div>
      </article>
    `;
  },

  createSquareMarker(lat, lng, color = "#F26430") {
    const icon = L.divIcon({
      className: "",
      html: `<div style="width:14px;height:14px;background:${color};border:2px solid #142221;box-shadow:0 0 0 1px #F2F5F3;"></div>`,
      iconSize: [14, 14],
      iconAnchor: [7, 7],
      popupAnchor: [0, -8]
    });
    return L.marker([lat, lng], { icon });
  },

  // Abilita lo spostamento mappa con 2 dita su dispositivi touch/mobile
  enableTwoFingerPan(mapInstance, containerId) {
    const container = document.getElementById(containerId);
    if (!container || !mapInstance) return;

    const isTouch = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
    if (!isTouch) return;

    mapInstance.dragging.disable();

    const hint = document.createElement("div");
    hint.className = "map-touch-hint";
    container.parentElement.appendChild(hint);

    let hintTimer = null;

    container.addEventListener("touchstart", (e) => {
      if (e.touches.length >= 2) {
        mapInstance.dragging.enable();
        hint.classList.remove("is-visible");
      } else {
        mapInstance.dragging.disable();
        hint.textContent = this.getLang() === "en"
          ? "Use two fingers to move the map"
          : "Usa due dita per spostare la mappa";
        hint.classList.add("is-visible");
        clearTimeout(hintTimer);
        hintTimer = setTimeout(() => hint.classList.remove("is-visible"), 1400);
      }
    }, { passive: true });

    container.addEventListener("touchend", () => {
      mapInstance.dragging.disable();
    }, { passive: true });
  }
};