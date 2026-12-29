/* Hand-drawn wobbly borders around .box / .pic */
(function (App) {
  const { NS, rand } = App;

  function rough(w, h, j) {
    const P = [[0, 0], [w, 0], [w, h], [0, h], [0, 0]];
    let d = '';
    P.forEach((p, i) => {
      if (!i) { d += `M${p[0] + rand(j)} ${p[1] + rand(j)}`; return; }
      const a = P[i - 1];
      d += `Q${(a[0] + p[0]) / 2 + rand(j * 2)} ${(a[1] + p[1]) / 2 + rand(j * 2)} ${p[0] + rand(j)} ${p[1] + rand(j)}`;
    });
    return d;
  }

  App.frame = function (box) {
    box.querySelector(':scope>svg.frame')?.remove();
    const w = box.offsetWidth, h = box.offsetHeight;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'frame');
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    for (let i = 0; i < 2; i++) {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', rough(w, h, 3.5));
      svg.appendChild(p);
    }
    box.prepend(svg);
    svg.querySelectorAll('path').forEach((p) =>
      p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 10));
  };
})(window.App);
