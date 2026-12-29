/* Typewriter effect for the hero subtitle */
(function (App) {
  App.initTyping = function (el, words) {
    let wi = 0, ci = 0, deleting = false;
    (function tick() {
      const w = words[wi];
      el.textContent = '> ' + w.slice(0, ci);
      if (!deleting && ci === w.length) { deleting = true; return setTimeout(tick, 1400); }
      if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
      ci += deleting ? -1 : 1;
      setTimeout(tick, deleting ? 40 : 80);
    })();
  };
})(window.App);
