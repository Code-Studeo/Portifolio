(() => {
  const projects = window.PORTFOLIO_CONFIG?.projects || [];
  const safeUrl = value => { try { const u = new URL(value); return ["https:", "http:"].includes(u.protocol) ? u.href : "#"; } catch { return "#"; } };
  const escape = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const tracks = [document.querySelector("#ribbon-one"), document.querySelector("#ribbon-two")];
  tracks.forEach((track, row) => {
    const ordered = row ? [...projects].reverse() : projects;
    track.innerHTML = [...ordered, ...ordered].map(project => `<img src="${escape(project.capture)}" alt="Prévia de ${escape(project.title)}" loading="lazy">`).join("");
  });
  const stack = document.querySelector("#project-stack");
  stack.innerHTML = projects.map((project, index) => {
    const number = String(index + 1).padStart(2, "0");
    return `<article class="project-card" style="--card-index:${index};--card-accent:${escape(project.accent)}"><div class="project-head"><span class="project-number">${number}</span><div><span class="project-category">${escape(project.segment)}</span><h3>${escape(project.title)}</h3></div><a class="project-open" href="${escape(safeUrl(project.liveUrl))}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${escape(project.title)} em nova aba">VER PROJETO ↗</a></div><a class="project-image-link" href="${escape(safeUrl(project.liveUrl))}" target="_blank" rel="noopener noreferrer" aria-label="Visitar ${escape(project.title)}"><img src="${escape(project.capture)}" alt="Captura do site ${escape(project.title)}" loading="lazy"></a><div class="project-foot"><span>CODE STUDEO <i>×</i> ${escape(project.title.toUpperCase())}</span><span>${number} / ${String(projects.length).padStart(2,"0")}</span></div></article>`;
  }).join("");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) {
    let frame = 0;
    const update = () => {
      const y = window.scrollY;
      document.documentElement.style.setProperty("--hero-shift-one", `${y * -.029}px`);
      document.documentElement.style.setProperty("--hero-shift-two", `${y * -.016}px`);
      document.documentElement.style.setProperty("--hero-shift-three", `${y * -.036}px`);
      document.documentElement.style.setProperty("--ribbon-shift-one", `${y * -.096}px`);
      document.documentElement.style.setProperty("--ribbon-shift-two", `${y * .12}px`);
      frame = 0;
    };
    window.addEventListener("scroll", () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
    update();
  }
})();
