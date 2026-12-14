document.addEventListener("DOMContentLoaded", () => {
  const obras = window.OBRAS || [];
  const search = document.getElementById("obra-search");
  const list = document.getElementById("obra-list");
  const count = document.getElementById("obra-count");
  const index = document.getElementById("obra-index");
  const modeBtns = [...document.querySelectorAll(".ed-view-toggle button")];
  if (!list) return;

  const norm = t => (t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const esc = t => (t || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const slug = t => norm(t).replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  let mode = "ano";

  // chave de composição: opus-base (001a/001b = mesma obra) ou título; para contar SEM duplicatas
  const compKey = o => { const m = (o.opus || "").match(/^\d+/); return m ? "op" + m[0] : "t" + norm(o.titulo); };
  const uniq = arr => new Set(arr.map(compKey)).size;
  const totalEl = document.getElementById("obra-total");
  if (totalEl) totalEl.textContent = uniq(obras);

  // ordem das famílias (segue a lógica do catálogo original)
  const FAM_ORDER = ["Orquestra / Ópera","Concertos","Quinteto de sopros","Quinteto de metais",
    "Formação Burle-Marx","Câmara (outras)","Cordas","Violino","Viola","Violoncelo","Contrabaixo",
    "Piano / Órgão / Cravo","Violão","Saxofone","Flauta","Flauta doce","Clarinete",
    "Oboé / Corne inglês","Fagote","Trompete","Trompa","Trombone","Eufônio","Tuba","Percussão",
    "Voz","Coro","Eletroacústica","Didáticas","Outras"];
  const famRank = f => { const i = FAM_ORDER.indexOf(f); return i === -1 ? 999 : i; };

  const card = o => {
    const meta = [o.opus ? `Opus ${esc(o.opus)}` : null, esc(o.instr), esc(o.dur)]
      .filter(Boolean).join(" · ");
    const links = (o.links || []).length
      ? `<p class="ed-obra-links">${o.links.map(l =>
          `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</p>` : "";
    const notas = o.notas ? `<p class="ed-pub-journal">${esc(o.notas)}</p>` : "";
    return `<article><div class="ed-pub-year">${esc(o.ano) || "s/d"}</div><div>` +
      `<p class="ed-obra-meta">${meta}</p><h2>${esc(o.titulo)}</h2>${notas}${links}</div></article>`;
  };

  const sortYear = (a, b) => (b.ano || 0) - (a.ano || 0) ||
    (parseInt(b.opus) || 0) - (parseInt(a.opus) || 0);

  const render = () => {
    const q = norm(search.value.trim());
    const match = o => !q || norm(`${o.titulo} ${o.instr} ${o.notas} opus ${o.opus} ${o.cats.join(" ")}`).includes(q);
    const shown = obras.filter(match);
    const u = uniq(shown);
    const versoes = shown.length - u;
    count.textContent = `${u} ${u === 1 ? "obra" : "obras"}` + (versoes > 0 ? ` · ${versoes} versões/arranjos` : "");
    index.innerHTML = "";

    if (mode === "ano") {
      const years = [...new Set(shown.map(o => o.ano).filter(Boolean))].sort((a, b) => b - a);
      const semData = shown.filter(o => !o.ano);
      let html = "";
      years.forEach(y => {
        const g = shown.filter(o => String(o.ano) === String(y)).sort(sortYear);
        html += `<section class="ed-cat"><h2 class="ed-cat-head" id="y-${y}">${y}<span>${g.length}</span></h2>${g.map(card).join("")}</section>`;
      });
      if (semData.length) html += `<section class="ed-cat"><h2 class="ed-cat-head">Sem data<span>${semData.length}</span></h2>${semData.map(card).join("")}</section>`;
      list.innerHTML = html;
      index.innerHTML = years.map(y => `<a href="#y-${y}">${y}</a>`).join("");
    } else {
      const fams = [...new Set(shown.flatMap(o => o.cats))].sort((a, b) => famRank(a) - famRank(b));
      list.innerHTML = fams.map(f => {
        const g = shown.filter(o => o.cats.includes(f)).sort(sortYear);
        return `<section class="ed-cat"><h2 class="ed-cat-head" id="f-${slug(f)}">${esc(f)}<span>${g.length}</span></h2>${g.map(card).join("")}</section>`;
      }).join("");
      index.innerHTML = fams.map(f => `<a href="#f-${slug(f)}">${esc(f)}</a>`).join("");
    }
  };

  modeBtns.forEach(b => b.addEventListener("click", () => {
    modeBtns.forEach(x => x.setAttribute("aria-selected", "false"));
    b.setAttribute("aria-selected", "true");
    mode = b.dataset.mode;
    render();
  }));
  search.addEventListener("input", render);
  render();
});
