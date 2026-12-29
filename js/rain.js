/* Doodle rain on the background canvas */
(function (App) {
  const { rand, reducedMotion } = App;
  const glyphs = ['✿','♡','★','✧','~','✎','<>','{ }','0','1','☾','✶','/>'];
  const colors = ['#ff9ecf','#9bffd8','#ffe58a','#b9a4ff','#8fd8ff'];
  const pick = (arr) => arr[Math.random() * arr.length | 0];

  App.initRain = function () {
    const cv = document.getElementById('rain');
    const cx = cv.getContext('2d');
    let drops = [], W, H;

    function size() {
      W = cv.width = innerWidth;
      H = cv.height = innerHeight;
      drops = Array.from({ length: Math.floor(W / 46) }, (_, i) => ({
        x: i * 46 + 10, y: Math.random() * H, v: 0.5 + Math.random() * 1.1,
        g: glyphs[i % glyphs.length], c: colors[i % colors.length], rot: rand(0.8),
      }));
    }

    function frame() {
      cx.fillStyle = 'rgba(0,0,0,.14)';
      cx.fillRect(0, 0, W, H);
      cx.font = '26px Caveat, cursive';
      drops.forEach((d) => {
        cx.save();
        cx.translate(d.x + Math.sin(d.y / 40) * 6, d.y);
        cx.rotate(d.rot + Math.sin(d.y / 60) * 0.2);
        cx.globalAlpha = 0.6;
        cx.fillStyle = d.c;
        cx.fillText(d.g, 0, 0);
        cx.restore();
        d.y += d.v;
        if (d.y > H + 30) { d.y = -20; d.g = pick(glyphs); d.c = pick(colors); }
      });
      requestAnimationFrame(frame);
    }

    size();
    addEventListener('resize', size);
    if (reducedMotion) { cx.fillStyle = '#000'; cx.fillRect(0, 0, W, H); }
    else frame();
  };
})(window.App);
