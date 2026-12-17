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
  "Salita Sassi - Superga (Sentiero della Dentiera)": {
    nome: "Sassi - Superga Climb (Rack Tramway Trail)",
    descrizione: "Classic climb from Piazza Gustavo Modena (Sassi) up to the Basilica of Superga through the woods alongside the historic rack tramway. Packed dirt alternating with cobblestone stretches and steep pitches, popular with both hikers and MTB riders."
  },
  "Anello del Parco di Superga e Tetti Civera": {
    nome: "Superga Park & Tetti Civera Loop",
    descrizione: "Circular route inside the Superga Hill Natural Park starting from the Basilica square. Alternates panoramic gravel roads facing the Alps with woodland stretches of beech and chestnut trees passing near Tetti Civera."
  },
  "Discesa Superga - Baldissero Torinese": {
    nome: "Superga - Baldissero Torinese Descent",
    descrizione: "Technical enduro-style trail dropping from the eastern slope of Superga toward Baldissero Torinese. Natural dirt surface, exposed roots and off-camber turns, preceded by short rolling climbs in the woods."
  },
  "Traversata Superga - San Mauro Torinese": {
    nome: "Superga - San Mauro Torinese Traverse",
    descrizione: "Northern link of the Superga Park descending toward San Mauro and the Rivodora area. Flowy woodland track with occasional loose sections and wide views over the Turin plain."
  },
  "Anello Mongreno - Reaglie": {
    nome: "Mongreno - Reaglie Loop",
    descrizione: "Hill loop between the Mongreno and Reaglie hamlets, well suited for training rides or MTB beginners. Runs mostly on wide country lanes and gravel tracks with steady gradients and no exposed sections."
  },
  "Anello della Rimembranza e Faro della Vittoria": {
    nome: "Rimembranza Park & Faro della Vittoria Loop",
    descrizione: "Easy panoramic loop around Colle della Maddalena (715 m) and Parco della Rimembranza, starting near the Faro della Vittoria monument. Wide gravel paths and gentle rollers suitable for all skill levels."
  },
  "Pian del Lot - Parco del Nobile": {
    nome: "Pian del Lot - Parco del Nobile",
    descrizione: "Classic Turin hills singletrack linking the wooded Pian del Lot area with Parco del Nobile. Alternates flowy packed-dirt segments with short root sections and natural turns through chestnut woods."
  },
  "Salita Parco Europa - Colle della Maddalena": {
    nome: "Parco Europa - Colle della Maddalena Climb",
    descrizione: "Panoramic ascent from Cavoretto and Parco Europa up to the summit of Colle della Maddalena. Mixed gravel and woodland surface, opening out toward downtown Turin and the Alps near the top."
  },
  "Discesa Val Pattonera": {
    nome: "Val Pattonera Descent",
    descrizione: "Technical line on the south-western side of Maddalena dropping into the Val Pattonera gully toward Moncalieri. Water ruts, tight switchbacks, loose stones and steep sections demand solid bike control."
  },
  "Anello Revigliasco - Pecetto - Maddalena": {
    nome: "Revigliasco - Pecetto - Maddalena Loop",
    descrizione: "Smooth hill ride linking the village of Revigliasco to the cherry orchards of Pecetto Torinese while climbing gently along the southern slopes of Maddalena. Mostly farm tracks and easy gravel with short paved links."
  },
  "Crinale GTC: Maddalena - Eremo dei Camaldolesi": {
    nome: "GTC Ridge: Maddalena - Eremo dei Camaldolesi",
    descrizione: "Stage of the Grande Traversata della Collina (GTC) following the watershed between Colle della Maddalena and Eremo dei Camaldolesi. Wide undulating forest trail ideal as a scenic link without exposed drops."
  },
  "Sentiero Eremo - Valle Ceppi": {
    nome: "Eremo - Valle Ceppi Trail",
    descrizione: "Varied route descending from the woods around Eremo dei Camaldolesi (615 m) into the Valle Ceppi hollow. Alternates leaf-covered cart tracks with rocky singletrack and frequent gradient changes."
  },
  "Anello Pino Torinese e Osservatorio Astrofisico": {
    nome: "Pino Torinese & Astrophysical Observatory Loop",
    descrizione: "Accessible loop around Pino Torinese and the Astrophysical Observatory (INAF) hill. Compact gravel roads and quiet green lanes with wide views toward the western Alps."
  },
  "Crinale GTC: Pino Torinese - Superga": {
    nome: "GTC Ridge: Pino Torinese - Superga",
    descrizione: "Demanding ridge segment between Pino Torinese and the Basilica of Superga, partly paralleling Strada Panoramica dei Colli with woodland dirt detours. Requires stamina for continuous rollers and technique on roots."
  },
  "Anello Reaglie - Eremo - Pino Torinese": {
    nome: "Reaglie - Eremo - Pino Torinese Loop",
    descrizione: "Full loop climbing from Reaglie up to Eremo dei Camaldolesi, continuing toward Pino Torinese and closing along wooded ridges. Significant elevation gain mixing steep ramps, fast sections and technical dirt and stone passages."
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