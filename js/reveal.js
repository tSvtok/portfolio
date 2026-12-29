/* Fade/draw elements in when they enter the viewport */
(function (App) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });

  App.reveal = (elements) => elements.forEach((el) => io.observe(el));
})(window.App);
