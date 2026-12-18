document.addEventListener("DOMContentLoaded", () => {
  const tabs = [...document.querySelectorAll(".ed-tabs [role=tab]")];
  tabs.forEach(tab => tab.addEventListener("click", () => {
    tabs.forEach(t => t.setAttribute("aria-selected", "false"));
    document.querySelectorAll(".ed-student-panel").forEach(p => p.classList.remove("active"));
    tab.setAttribute("aria-selected", "true");
    document.getElementById(tab.dataset.panel)?.classList.add("active");
  }));

  const publications = window.PUBLICACOES || [];
  const search = document.getElementById("pub-search");
  const year = document.getElementById("pub-year");
  const list = document.getElementById("pub-list");
  const count = document.getElementById("pub-count");
  const normalize = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const publicationLinks = p => {
    const links = [
      [p.pdf, "Abrir PDF"],
      [p.link, "Na revista"],
      [p.doi, "Consultar DOI"],
      [p.academia, "Academia.edu"]
    ].filter(([url]) => url);
    if (!links.length) return "";
    return '<p class="ed-obra-links">' + links.map(([url, label]) =>
      `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
    ).join(" ") + "</p>";
  };
  const render = () => {
    if (!list) return;
    const query = normalize(search.value.trim());
    const selectedYear = year.value;
    const shown = publications.filter(p => (!selectedYear || String(p.ano) === selectedYear) && (!query || normalize(`${p.autores} ${p.titulo} ${p.periodico}`).includes(query)));
    count.textContent = `${shown.length} ${shown.length === 1 ? "publicação" : "publicações"}`;
    list.innerHTML = shown.map(p => `<article><div class="ed-pub-year">${p.ano}</div><div><p class="ed-pub-authors">${p.autores}</p><h2>${p.titulo}</h2><p class="ed-pub-journal">${p.periodico}</p>${publicationLinks(p)}</div></article>`).join("");
  };
  if (year) {
    [...new Set(publications.map(p => p.ano))].sort((a,b) => b-a).forEach(value => year.insertAdjacentHTML("beforeend", `<option>${value}</option>`));
    search.addEventListener("input", render); year.addEventListener("change", render); render();
  }

  const local = ["pitom", "beira"].join("");
  const domain = ["musica", "ufrj", "br"].join(".");
  document.querySelectorAll(".js-email").forEach(button => button.addEventListener("click", () => { window.location.href = `mailto:${local}@${domain}`; }));

  // Botão flutuante "voltar ao topo" (global, em todas as páginas)
  const toTop = document.createElement("button");
  toTop.type = "button";
  toTop.className = "ed-to-top";
  toTop.setAttribute("aria-label", "Voltar ao topo");
  toTop.innerHTML = "<span aria-hidden=\"true\">↑</span>";
  document.body.appendChild(toTop);
  const toggleToTop = () => toTop.classList.toggle("show", window.scrollY > 400);
  window.addEventListener("scroll", toggleToTop, { passive: true });
  toggleToTop();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
});
