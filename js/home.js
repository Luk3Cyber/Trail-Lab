document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("sentieri-evidenza");
  if (!container) return;

  let sentieriCache = [];

  function render() {
    const lang = window.TrailAPI.getLang();

    if (!sentieriCache.length) {
      container.innerHTML = `
        <div class="glass-panel state-box" style="grid-column: 1 / -1;">
          ${lang === "en" ? "No featured trails available at the moment." : "Nessun sentiero in evidenza disponibile al momento."}
        </div>
      `;
      return;
    }

    container.innerHTML = sentieriCache
      .map((sentiero) => window.TrailAPI.renderTrailCard(sentiero))
      .join("");
  }

  async function initHome() {
    try {
      // Stato 1: Caricamento (già presente nell'HTML iniziale)
      const data = await window.TrailAPI.fetchTable(
        "sentieri?select=*,zone(nome)&order=id.asc&limit=3"
      );

      // Stato 2 e 3: Dati o Nessun dato
      sentieriCache = Array.isArray(data) ? data : [];
      render();
    } catch (error) {
      // Stato 4: Errore
      const lang = window.TrailAPI.getLang();
      container.innerHTML = `
        <div class="glass-panel state-box state-error" style="grid-column: 1 / -1;">
          ${lang === "en"
            ? "Unable to load featured trails. Please try again later."
            : "Impossibile caricare i sentieri in evidenza. Riprova più tardi."}
        </div>
      `;
    }
  }

  window.addEventListener("traillab:langchange", () => {
    if (sentieriCache.length) render();
  });

  initHome();
});