document.addEventListener("DOMContentLoaded", () => {
  const listaEl = document.getElementById("lista-sentieri");
  const conteggioEl = document.getElementById("conteggio-sentieri");
  const filtroZona = document.getElementById("filtro-zona");
  const filtroDiff = document.getElementById("filtro-difficolta");
  const btnReset = document.getElementById("btn-reset-filtri");

  if (!listaEl) return;

  let tuttiSentieri = [];
  let tutteZone = [];
  let map = null;
  let markersLayer = null;

  function initMap() {
    const mapBox = document.getElementById("map-generale");
    if (!mapBox || typeof L === "undefined") return;

    map = L.map("map-generale").setView([45.055, 7.745], 12);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(map);

    markersLayer = L.layerGroup().addTo(map);
    window.TrailAPI.enableTwoFingerPan(map, "map-generale");
  }

  function popolaFiltroZone() {
    const current = filtroZona.value;
    const allLabel = window.TrailAPI.getLang() === "en" ? "All sectors" : "Tutte le zone";
    filtroZona.innerHTML = `<option value="tutte" data-i18n="opt_tutte_zone">${allLabel}</option>`;

    tutteZone.forEach((z) => {
      const opt = document.createElement("option");
      opt.value = String(z.id);
      opt.textContent = window.TrailAPI.translateZoneName(z.nome);
      filtroZona.appendChild(opt);
    });

    filtroZona.value = current || "tutte";
  }

  function aggiornaMappa(sentieriFiltrati) {
    if (!map || !markersLayer) return;
    markersLayer.clearLayers();

    if (!sentieriFiltrati.length) return;

    const lang = window.TrailAPI.getLang();
    const bounds = [];

    sentieriFiltrati.forEach((s) => {
      const lat = Number(s.latitudine);
      const lng = Number(s.longitudine);
      if (Number.isNaN(lat) || Number.isNaN(lng)) return;

      bounds.push([lat, lng]);
      const marker = window.TrailAPI.createSquareMarker(lat, lng, "#F26430");
      const linkLabel = lang === "en" ? "Open details" : "Apri dettagli";
      const t = window.TrailAPI.translateTrail(s);

      marker.bindPopup(`
        <div style="font-family: sans-serif; color: #142221;">
          <strong>${window.TrailAPI.escapeHTML(t.nome)}</strong><br>
          <span>${s.lunghezza_km} km &bull; +${s.dislivello_m} m</span><br>
          <a href="dettaglio.html?id=${s.id}" style="color: #d94e1f; font-weight: bold;">${linkLabel} &rarr;</a>
        </div>
      `);

      marker.addTo(markersLayer);
    });

    if (bounds.length === 1) {
      map.setView(bounds[0], 14);
    } else if (bounds.length > 1) {
      map.fitBounds(bounds, { padding: [35, 35] });
    }
  }

  function applicaFiltri() {
    const zonaVal = filtroZona.value;
    const diffVal = filtroDiff.value.trim().toLowerCase();
    const lang = window.TrailAPI.getLang();

    const filtrati = tuttiSentieri.filter((s) => {
      const matchZona = zonaVal === "tutte" || String(s.zona_id) === zonaVal;
      const sDiff = (s.difficolta || "").trim().toLowerCase();
      const matchDiff =
        diffVal === "tutte" ||
        sDiff === diffVal ||
        (diffVal === "medio" && sDiff === "media");
      return matchZona && matchDiff;
    });

    conteggioEl.textContent = filtrati.length;
    aggiornaMappa(filtrati);

    if (!filtrati.length) {
      listaEl.innerHTML = `
        <div class="glass-panel state-box" style="grid-column: 1 / -1;">
          ${lang === "en"
            ? "No trails found matching the selected filters."
            : "Nessun sentiero trovato con i filtri selezionati."}
        </div>
      `;
      return;
    }

    listaEl.innerHTML = filtrati
      .map((s) => window.TrailAPI.renderTrailCard(s))
      .join("");
  }

  async function initSentieri() {
    initMap();

    try {
      const [zoneData, sentieriData] = await Promise.all([
        window.TrailAPI.fetchTable("zone?select=*&order=id.asc"),
        window.TrailAPI.fetchTable("sentieri?select=*,zone(nome)&order=id.asc")
      ]);

      tutteZone = Array.isArray(zoneData) ? zoneData : [];
      tuttiSentieri = Array.isArray(sentieriData) ? sentieriData : [];

      popolaFiltroZone();
      applicaFiltri();
    } catch (error) {
      const lang = window.TrailAPI.getLang();
      listaEl.innerHTML = `
        <div class="glass-panel state-box state-error" style="grid-column: 1 / -1;">
          ${lang === "en"
            ? "Error loading trails archive. Check your connection and try again."
            : "Errore nel caricamento dell'archivio sentieri. Verifica la connessione e riprova."}
        </div>
      `;
    }
  }

  filtroZona.addEventListener("change", applicaFiltri);
  filtroDiff.addEventListener("change", applicaFiltri);

  btnReset.addEventListener("click", () => {
    filtroZona.value = "tutte";
    filtroDiff.value = "tutte";
    applicaFiltri();
  });

  window.addEventListener("traillab:langchange", () => {
    if (tutteZone.length) popolaFiltroZone();
    if (tuttiSentieri.length) applicaFiltri();
  });

  initSentieri();
});