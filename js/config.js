// Configurazione Supabase
const SUPABASE_URL = "https://mufpawrjyseoyvhfrbfn.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_whXmi444sl41SemUrdTS5A_wdu5PgWi";

window.TrailAPI = {
  // Esegue una chiamata GET alle REST API di Supabase
  async fetchTable(endpoint) {
    if (!SUPABASE_URL.startsWith("http") || !SUPABASE_ANON_KEY || SUPABASE_ANON_KEY.includes("INSERISCI")) {
      throw new Error("Configurazione Supabase mancante in js/config.js");
    }

    const response = await fetch(`${SUPABASE_URL}/rest/v1/${endpoint}`, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json"
      }
    });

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
    const d = (diff || "").toLowerCase();
    if (d === "facile") return "badge badge-facile";
    if (d === "medio") return "badge badge-medio";
    return "badge badge-difficile";
  },

  // Genera l'HTML di una singola card sentiero
  renderTrailCard(sentiero) {
    const lang = this.getLang();
    const zonaNome = sentiero.zone ? sentiero.zone.nome : "Collina di Torino";
    const btnLabel = lang === "en" ? "Technical Sheet" : "Scheda Tecnica";

    return `
      <article class="glass-panel trail-card">
        <div>
          <div class="trail-card-top">
            <div>
              <span class="trail-zone">${this.escapeHTML(zonaNome)}</span>
              <h3>${this.escapeHTML(sentiero.nome)}</h3>
            </div>
            <span class="${this.getBadgeClass(sentiero.difficolta)}">
              ${this.escapeHTML(this.formatDifficolta(sentiero.difficolta))}
            </span>
          </div>
          <p class="trail-desc" style="margin-top: 0.85rem;">
            ${this.escapeHTML(sentiero.descrizione)}
          </p>
        </div>

        <div>
          <div class="trail-metrics">
            <span>${lang === "en" ? "DIST" : "DIST"}: <strong>${sentiero.lunghezza_km} km</strong></span>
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
  }
};