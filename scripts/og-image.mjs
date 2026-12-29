// Builds public/og-image.png (1200x630) with the real JetBrains Mono and Caveat fonts.
// Usage: node scripts/og-image.mjs
// Needs a Chromium that Playwright can launch (npx playwright install chromium).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const readFont = (p) => `data:font/woff2;base64,${fs.readFileSync(path.join(root, p)).toString('base64')}`
const mono = readFont('node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2')
const hand = readFont('node_modules/@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2')

const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
@font-face { font-family: 'Mono'; src: url(${mono}) format('woff2'); font-weight: 100 800; }
@font-face { font-family: 'Hand'; src: url(${hand}) format('woff2'); font-weight: 400 700; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { width: 1200px; height: 630px; background: #000; color: #f3f3f7; font-family: 'Mono', monospace; overflow: hidden; position: relative; }
.wrap { position: absolute; inset: 0; padding: 58px 64px; display: flex; flex-direction: column; justify-content: space-between; }
.kicker { color: #9bffd8; font-size: 24px; letter-spacing: 0.02em; }
.kicker b { font-weight: 700; }
h1 { font-size: 86px; line-height: 1; font-weight: 700; letter-spacing: -0.02em; margin-top: 18px; }
h1 .pink { display: block; font-family: 'Hand', cursive; font-weight: 700; font-size: 142px; line-height: 0.86; color: #ff9ecf; margin-top: 6px; }
.role { font-size: 27px; color: #ffe58a; margin-top: 26px; }
.note { font-family: 'Hand', cursive; font-size: 40px; color: #8fd8ff; margin-top: 10px; }
.tags { display: flex; gap: 26px; font-size: 22px; color: #b9a4ff; }
.tags span::before { content: '#'; opacity: 0.6; }
.art { position: absolute; right: 34px; top: 40px; width: 470px; height: 550px; }
.frame { position: absolute; inset: 118px 24px 64px 24px; }
.bottom { display: flex; justify-content: space-between; align-items: flex-end; }
.site { font-size: 20px; color: #ababbe; }
.hearts { color: #ff9ecf; font-family: 'Hand', cursive; font-size: 36px; letter-spacing: 6px; }
</style></head>
<body>
  <div class="wrap">
    <div>
      <p class="kicker"><b>khadija@sketchbook</b>:~$ open og-image.png</p>
      <h1>Khadija <span class="pink">El Haddad</span></h1>
      <p class="role">&gt; Full Stack Web Developer</p>
      <p class="note">One hand-drawn line through my story</p>
    </div>
    <div class="bottom">
      <div class="tags"><span>vue</span><span>nuxt</span><span>python</span><span>laravel</span><span>docker</span></div>
      <div class="hearts">♡ ♡ ♡</div>
    </div>
  </div>

  <svg class="art" viewBox="0 0 470 550" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <!-- wobbly frame behind the line -->
    <path class="frame" d="M14 18 Q210 6 432 16 Q446 250 434 470 Q240 484 18 468 Q6 250 14 18 Z" stroke="#8fd8ff" stroke-width="3" opacity="0.5" stroke-dasharray="1 0"/>
    <path class="frame" style="transform: translate(7px, 9px)" d="M16 22 Q220 8 428 20 Q440 256 430 464 Q238 478 22 462 Q10 254 16 22 Z" stroke="#8fd8ff" stroke-width="2" opacity="0.25"/>
    <!-- the one line -->
    <path d="M40 452 Q120 380 190 430 T330 380 T440 420" stroke="#ff9ecf" stroke-width="5"/>
    <!-- doodles -->
    <g stroke="#ffe58a" stroke-width="5">
      <path d="M96 120 l0 38 M77 139 l38 0"/>
      <path d="M372 190 l0 26 M359 203 l26 0"/>
    </g>
    <g stroke="#b9a4ff" stroke-width="5">
      <path d="M150 250 q26 -30 52 -6 q22 22 -52 74 q-74 -52 -52 -74 q26 -24 52 6 Z" transform="translate(10 20) scale(0.72) translate(160 200)"/>
      <path d="M330 300 a26 26 0 1 1 0.1 0 L330 350 Z" stroke="#9bffd8" transform="translate(20 -40)"/>
      <path d="M330 300 a26 26 0 1 1 0.1 0" stroke="#9bffd8"/>
    </g>
    <g stroke="#9bffd8" stroke-width="5">
      <path d="M 118 330 q 22 -16 40 4 q -20 16 -40 -4 Z"/>
      <path d="M 196 372 q 22 -16 40 4 q -20 16 -40 -4 Z"/>
    </g>
    <text x="236" y="498" text-anchor="middle" font-family="'Hand', cursive" font-size="38" fill="#9bffd8">one line, whole story</text>
  </svg>
</body></html>`

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-color-profile=srgb'],
})
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
await page.setContent(html, { waitUntil: 'load' })
await page.evaluate(() => document.fonts.ready)
await page.waitForTimeout(300)
const out = path.join(root, 'public/og-image.png')
await page.screenshot({ path: out, type: 'png' })
await browser.close()
console.log('wrote', out)
