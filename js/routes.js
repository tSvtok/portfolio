/* Scroll-drawn paths connecting cards inside each .group */
(function (App) {
  const { NS, rand, clamp, cssVar } = App;
  let routes = [];

  function build() {
    routes = [];
    document.querySelectorAll('.group').forEach((g) => {
      g.querySelector(':scope>svg.route')?.remove();
      const gr = g.getBoundingClientRect();
      const items = [...g.querySelectorAll('.item')];
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('class', 'route');
      svg.setAttribute('viewBox', `0 0 ${gr.width} ${gr.height}`);
      svg.style.setProperty('--c', cssVar(g.dataset.route));
      g.appendChild(svg);

      for (let i = 0; i < items.length - 1; i++) {
        const A = items[i].getBoundingClientRect();
        const B = items[i + 1].getBoundingClientRect();
        const x1 = A.left - gr.left + A.width / 2 + rand(30), y1 = A.bottom - gr.top + 2;
        const x2 = B.left - gr.left + B.width / 2 + rand(30), y2 = B.top - gr.top - 4;
        const m = (y1 + y2) / 2;
        const d = `M${x1} ${y1} C${x1 + rand(60)} ${m - 20} ${x2 + rand(60)} ${m + 20} ${x2} ${y2}`;

        const p = document.createElementNS(NS, 'path');
        p.setAttribute('d', d);
        const dot = document.createElementNS(NS, 'circle');
        dot.setAttribute('r', 5);
        svg.append(p, dot);

        const L = p.getTotalLength();
        p.style.strokeDasharray = L;
        p.style.strokeDashoffset = L;
        dot.style.opacity = 0;
        routes.push({ p, dot, L, top: gr.top + scrollY + y1, bot: gr.top + scrollY + y2 });
      }
    });
    update();
  }

  function update() {
    const line = scrollY + innerHeight * 0.72;
    routes.forEach((o) => {
      const t = clamp((line - o.top) / (o.bot - o.top), 0, 1);
      o.p.style.strokeDashoffset = o.L * (1 - t);
      if (t > 0 && t < 1) {
        const pt = o.p.getPointAtLength(o.L * t);
        o.dot.setAttribute('cx', pt.x);
        o.dot.setAttribute('cy', pt.y);
        o.dot.style.opacity = 1;
      } else {
        o.dot.style.opacity = 0;
      }
    });
  }

  App.routes = { build, update };
})(window.App);
