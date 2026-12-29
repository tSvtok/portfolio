# Khadija El Haddad — Portfolio

Static portfolio site. No build step: open `index.html` in a browser (or run `python3 -m http.server`).

```
portfolio/
├── index.html          # markup only
├── css/
│   ├── variables.css   # colors, fonts (design tokens)
│   ├── base.css        # reset, typography, buttons
│   ├── layout.css      # nav, sections, hero, footer
│   ├── components.css  # box, frame, tag, card, pic, portrait
│   ├── animations.css  # keyframes, reveal
│   └── responsive.css  # media queries
├── js/
│   ├── utils.js        # App namespace + helpers (load first)
│   ├── frames.js       # hand-drawn borders
│   ├── routes.js       # scroll-drawn connector lines
│   ├── reveal.js       # IntersectionObserver reveal
│   ├── rain.js         # doodle rain canvas
│   ├── typing.js       # typewriter text
│   └── main.js         # entry point (load last)
└── assets/images/      # add your photo as photo.jpg
```

Script order in `index.html` matters: `utils.js` first, `main.js` last.
