// Endpoint pubblico Wikipedia Geosearch API (Wikimedia Foundation - CORS attivo con origin=*)
const WIKI_API_URL = "https://it.wikipedia.org/w/api.php";

document.addEventListener("DOMContentLoaded", () => {
  const selettore = document.getElementById("selettore-sentiero");
  const statoEl = document.getElementById("stato-dettaglio");
  const contenutoEl = document.getElementById("contenuto-dettaglio");
  const poiBox = document.getElementById("overpass-risultati");

  if (!selettore) return;

  let tuttiSentieri = [];
  let sentieroCorrente = null;
  let ultimiLuoghi = null;
  let erroreApi = false;
  let map = null;
  let localLayer = null;

  function initLocalMap() {
    const mapBox = document.getElementById("map-dettaglio");
    if (!mapBox || typeof L === "undefined") return;

    map = L.map("map-dettaglio").setView([45.055, 7.745], 14);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(map);

    localLayer = L.layerGroup().addTo(map);
    window.TrailAPI.enableTwoFingerPan(map, "map-dettaglio");
  }

  function mostraStatoInizialeVuoto() {
    const lang = window.TrailAPI.getLang();
    sentieroCorrente = null;
    ultimiLuoghi = null;
    erroreApi = false;

    if (localLayer) {
      localLayer.clearLayers();
    }
    if (poiBox) {
      poiBox.innerHTML = "";
    }

    contenutoEl.hidden = true;
    statoEl.hidden = false;
    statoEl.innerHTML = `
      <div class="glass-panel state-box">
        ${lang === "en"
          ? "Select a trail from the menu above to view its details, map and points of interest."
          : "Seleziona un tracciato dal menu in alto per visualizzarne dettagli, mappa e punti di interesse."}
      </div>
    `;
  }

  function popolaSelettore() {
    const lang = window.TrailAPI.getLang();
    const currentVal = selettore.value;
    const placeholder = lang === "en" ? "Select a trail..." : "Seleziona un tracciato...";

    selettore.innerHTML =
      `<option value="">${placeholder}</option>` +
      tuttiSentieri
        .map((s) => {
          const t = window.TrailAPI.translateTrail(s);
          return `<option value="${s.id}">${window.TrailAPI.escapeHTML(t.nome)}</option>`;
        })
        .join("");

    selettore.value = currentVal || "";
  }

  function renderPoiUI() {
    const lang = window.TrailAPI.getLang();

    if (erroreApi) {
      poiBox.innerHTML = `
        <div class="glass-panel state-box state-error" style="margin-top: 0.85rem; padding: 1rem;">
          ${lang === "en"
            ? "Wikipedia API service temporarily unavailable. Trail details remain accessible."
            : "Servizio Wikipedia API momentaneamente non raggiungibile. I dati del sentiero restano consultabili."}
        </div>
      `;
      return;
    }

    if (!ultimiLuoghi) return;

    if (ultimiLuoghi.length === 0) {
      poiBox.innerHTML = `
        <p class="trail-desc" style="margin-top: 0.85rem;">
          ${lang === "en"
            ? "No points of interest mapped within 3 km of the trailhead."
            : "Nessun punto di interesse censito nel raggio di 3 km dal punto di partenza."}
        </p>
      `;
      return;
    }

    const itemsHTML = ultimiLuoghi
      .map((item) => {
        const titolo = window.TrailAPI.escapeHTML(item.title);
        const distanza = Math.round(item.dist);
        const wikiUrl = `https://it.wikipedia.org/?curid=${item.pageid}`;
        return `
          <li class="poi-item">
            <a href="${wikiUrl}" target="_blank" rel="noopener" style="text-decoration: underline;">
              ${titolo}
            </a>
            <strong style="font-family: var(--font-mono); color: var(--accent-orange);">${distanza} m</strong>
          </li>
        `;
      })
      .join("");

    poiBox.innerHTML = `<ul class="poi-list">${itemsHTML}</ul>`;
  }

  function aggiungiMarkerLuoghi() {
    if (!map || !localLayer || !ultimiLuoghi) return;

    ultimiLuoghi.forEach((item) => {
      const marker = window.TrailAPI.createSquareMarker(item.lat, item.lon, "#38bdf8");
      const distanza = Math.round(item.dist);
      marker.bindPopup(`
        <div style="font-family: sans-serif; color: #142221;">
          <strong>${window.TrailAPI.escapeHTML(item.title)}</strong><br>
          <span>${distanza} m</span>
        </div>
      `);
      marker.addTo(localLayer);
    });
  }

  async function cercaPuntiInteresse(lat, lng) {
    const lang = window.TrailAPI.getLang();
    erroreApi = false;
    ultimiLuoghi = null;

    poiBox.innerHTML = `
      <p class="trail-desc" style="margin-top: 0.85rem;">
        ${lang === "en" ? "Searching nearby points of interest..." : "Ricerca punti di interesse in corso..."}
      </p>
    `;

    const params = new URLSearchParams({
      action: "query",
      list: "geosearch",
      gscoord: `${lat}|${lng}`,
      gsradius: "3000",
      gslimit: "5",
      format: "json",
      origin: "*"
    });

    try {
      const res = await fetch(`${WIKI_API_URL}?${params.toString()}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const json = await res.json();
      ultimiLuoghi = (json.query && Array.isArray(json.query.geosearch))
        ? json.query.geosearch
        : [];

      aggiungiMarkerLuoghi();
      renderPoiUI();
    } catch (err) {
      erroreApi = true;
      renderPoiUI();
    }
  }

  function aggiornaTestiSentiero(sentiero) {
    const zonaOriginale = sentiero.zone ? sentiero.zone.nome : "Collina di Torino";
    const zonaDescOriginale = sentiero.zone ? sentiero.zone.descrizione : "";
    const t = window.TrailAPI.translateTrail(sentiero);

    document.getElementById("det-zona").textContent = window.TrailAPI.translateZoneName(zonaOriginale);
    document.getElementById("det-nome").textContent = t.nome;

    const badge = document.getElementById("det-difficolta");
    badge.className = window.TrailAPI.getBadgeClass(sentiero.difficolta);
    badge.textContent = window.TrailAPI.formatDifficolta(sentiero.difficolta);

    document.getElementById("det-descrizione").textContent = t.descrizione;
    document.getElementById("det-zona-desc").textContent = window.TrailAPI.translateZoneDesc(zonaOriginale, zonaDescOriginale);
  }

  function mostraSentiero(sentiero) {
    if (!sentiero) {
      mostraStatoInizialeVuoto();
      return;
    }

    sentieroCorrente = sentiero;
    statoEl.hidden = true;
    contenutoEl.hidden = false;

    aggiornaTestiSentiero(sentiero);

    document.getElementById("det-lunghezza").textContent = `${sentiero.lunghezza_km} km`;
    document.getElementById("det-dislivello").textContent = `+${sentiero.dislivello_m} m`;
    document.getElementById("det-lat").textContent = Number(sentiero.latitudine).toFixed(5);
    document.getElementById("det-lng").textContent = Number(sentiero.longitudine).toFixed(5);

    const lat = Number(sentiero.latitudine);
    const lng = Number(sentiero.longitudine);
    const t = window.TrailAPI.translateTrail(sentiero);

    if (map && localLayer && !Number.isNaN(lat) && !Number.isNaN(lng)) {
      localLayer.clearLayers();
      map.invalidateSize();
      map.setView([lat, lng], 13);

      const trailMarker = window.TrailAPI.createSquareMarker(lat, lng, "#F26430");
      trailMarker.bindPopup(`<strong>${window.TrailAPI.escapeHTML(t.nome)}</strong>`).openPopup();
      trailMarker.addTo(localLayer);
    }

    cercaPuntiInteresse(lat, lng);
  }

  async function initDettaglio() {
    initLocalMap();

    try {
      const data = await window.TrailAPI.fetchTable(
        "sentieri?select=*,zone(nome,descrizione)&order=id.asc"
      );

      tuttiSentieri = Array.isArray(data) ? data : [];
      const lang = window.TrailAPI.getLang();

      if (!tuttiSentieri.length) {
        selettore.innerHTML = `<option value="">${lang === "en" ? "No trails available" : "Nessun sentiero disponibile"}</option>`;
        statoEl.innerHTML = `
          <div class="glass-panel state-box">
            ${lang === "en" ? "No trails found in the archive." : "Nessun sentiero presente nell'archivio."}
          </div>
        `;
        return;
      }

      popolaSelettore();

      const params = new URLSearchParams(window.location.search);
      const idParam = params.get("id");
      const scelto = idParam ? tuttiSentieri.find((s) => String(s.id) === idParam) : null;

      if (scelto) {
        selettore.value = String(scelto.id);
        mostraSentiero(scelto);
      } else {
        selettore.value = "";
        mostraStatoInizialeVuoto();
      }
    } catch (error) {
      const lang = window.TrailAPI.getLang();
      selettore.innerHTML = `<option value="">${lang === "en" ? "Loading error" : "Errore caricamento"}</option>`;
      statoEl.innerHTML = `
        <div class="glass-panel state-box state-error">
          ${lang === "en"
            ? "Unable to load trail details. Please try again later."
            : "Impossibile caricare la scheda tecnica del sentiero. Riprova più tardi."}
        </div>
      `;
    }
  }

  selettore.addEventListener("change", () => {
    const id = selettore.value;
    if (!id) {
      window.history.replaceState({}, "", "dettaglio.html");
      mostraStatoInizialeVuoto();
      return;
    }

    const trovato = tuttiSentieri.find((s) => String(s.id) === id);
    if (trovato) {
      window.history.replaceState({}, "", `dettaglio.html?id=${trovato.id}`);
      mostraSentiero(trovato);
    }
  });

  window.addEventListener("traillab:langchange", () => {
    if (tuttiSentieri.length) popolaSelettore();
    if (sentieroCorrente) {
      aggiornaTestiSentiero(sentieroCorrente);
      renderPoiUI();
    } else if (tuttiSentieri.length) {
      mostraStatoInizialeVuoto();
    }
  });

  initDettaglio();
});