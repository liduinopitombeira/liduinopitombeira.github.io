document.addEventListener("DOMContentLoaded", () => {
  const pinturas = window.PINTURAS || [];
  const list = document.getElementById("paint-list");
  if (!list) return;

  const esc = t => (t || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  const totalEl = document.getElementById("paint-total");
  if (totalEl) totalEl.textContent = pinturas.length;

  list.innerHTML = pinturas.map(p => {
    const tec = p.tecnica ? `<span>${esc(p.tecnica)}</span>` : "";
    return `<figure class="ed-paint">` +
      `<a href="${esc(p.imagem)}" target="_blank" rel="noopener"><img loading="lazy" src="${esc(p.imagem)}" alt="${esc(p.titulo)}"></a>` +
      `<figcaption><strong>${esc(p.titulo)}</strong>${tec}</figcaption></figure>`;
  }).join("");
});
