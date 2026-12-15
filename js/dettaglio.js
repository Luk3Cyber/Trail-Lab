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

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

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

  function mostraSentiero(sentiero) {
    if (!sentiero) return;
    sentieroCorrente = sentiero;

    statoEl.hidden = true;
    contenutoEl.hidden = false;

    const zonaNome = sentiero.zone ? sentiero.zone.nome : "Collina di Torino";
    const zonaDesc = sentiero.zone ? sentiero.zone.descrizione : "";

    document.getElementById("det-zona").textContent = zonaNome;
    document.getElementById("det-nome").textContent = sentiero.nome;

    const badge = document.getElementById("det-difficolta");
    badge.className = window.TrailAPI.getBadgeClass(sentiero.difficolta);
    badge.textContent = window.TrailAPI.formatDifficolta(sentiero.difficolta);

    document.getElementById("det-lunghezza").textContent = `${sentiero.lunghezza_km} km`;
    document.getElementById("det-dislivello").textContent = `+${sentiero.dislivello_m} m`;
    document.getElementById("det-lat").textContent = Number(sentiero.latitudine).toFixed(5);
    document.getElementById("det-lng").textContent = Number(sentiero.longitudine).toFixed(5);
    document.getElementById("det-descrizione").textContent = sentiero.descrizione;
    document.getElementById("det-zona-desc").textContent = zonaDesc;

    const lat = Number(sentiero.latitudine);
    const lng = Number(sentiero.longitudine);

    if (map && localLayer && !Number.isNaN(lat) && !Number.isNaN(lng)) {
      localLayer.clearLayers();
      map.invalidateSize();
      map.setView([lat, lng], 13);

      const trailMarker = window.TrailAPI.createSquareMarker(lat, lng, "#F26430");
      trailMarker.bindPopup(`<strong>${window.TrailAPI.escapeHTML(sentiero.nome)}</strong>`).openPopup();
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

      selettore.innerHTML = tuttiSentieri
        .map((s) => `<option value="${s.id}">${window.TrailAPI.escapeHTML(s.nome)}</option>`)
        .join("");

      const params = new URLSearchParams(window.location.search);
      const idParam = params.get("id");
      const scelto = tuttiSentieri.find((s) => String(s.id) === idParam) || tuttiSentieri[0];

      selettore.value = String(scelto.id);
      mostraSentiero(scelto);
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
    const trovato = tuttiSentieri.find((s) => String(s.id) === id);
    if (trovato) {
      window.history.replaceState({}, "", `dettaglio.html?id=${trovato.id}`);
      mostraSentiero(trovato);
    }
  });

  window.addEventListener("traillab:langchange", () => {
    if (sentieroCorrente) {
      const badge = document.getElementById("det-difficolta");
      badge.textContent = window.TrailAPI.formatDifficolta(sentieroCorrente.difficolta);
      renderPoiUI();
    }
  });

  initDettaglio();
});