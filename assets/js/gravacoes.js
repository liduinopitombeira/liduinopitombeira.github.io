document.addEventListener("DOMContentLoaded", () => {
  const recs = window.GRAVACOES || [];
  const search = document.getElementById("rec-search");
  const list = document.getElementById("rec-list");
  const count = document.getElementById("rec-count");
  if (!list) return;

  const norm = t => (t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const esc = t => (t || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  const totalEl = document.getElementById("rec-total");
  if (totalEl) totalEl.textContent = recs.length;

  const card = r => {
    const capa = r.capa
      ? `<div class="ed-rec-cover"><img loading="lazy" src="${esc(r.capa)}" alt="${esc(r.titulo)}"></div>`
      : `<div class="ed-rec-cover ed-rec-nocover"><span>♪</span></div>`;
    const obra = r.obra ? `<p class="ed-rec-work">${esc(r.obra)}</p>` : "";
    return `<article class="ed-rec-card">${capa}<div class="ed-rec-body"><h2>${esc(r.titulo)}</h2>${obra}</div></article>`;
  };

  const render = () => {
    const q = norm(search.value.trim());
    const shown = recs.filter(r => !q || norm(`${r.titulo} ${r.obra}`).includes(q));
    count.textContent = `${shown.length} ${shown.length === 1 ? "gravação" : "gravações"}`;
    list.innerHTML = shown.map(card).join("");
  };

  search.addEventListener("input", render);
  render();
});
