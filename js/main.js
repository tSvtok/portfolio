/* Entry point: wires everything together */
(function (App) {
  // Wrap each project screenshot in a taped "photo"
  document.querySelectorAll('svg.shot').forEach((s) => {
    const d = document.createElement('div');
    d.className = 'pic';
    s.replaceWith(d);
    d.appendChild(s);
  });

  const boxes = [...document.querySelectorAll('.box, .pic')];
  App.reveal(boxes);
  App.reveal([...document.querySelectorAll('.reveal')]);

  function setup() {
    boxes.forEach(App.frame);
    App.routes.build();
  }

  document.fonts.ready.then(setup);
  setTimeout(setup, 700);

  let t;
  addEventListener('resize', () => { clearTimeout(t); t = setTimeout(setup, 200); });
  addEventListener('scroll', App.routes.update, { passive: true });

  App.initRain();
  App.initTyping(document.getElementById('type'),
    ['full-stack developer', 'vue & laravel builder', 'python api developer']);
})(window.App);
