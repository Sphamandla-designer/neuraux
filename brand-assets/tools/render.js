/* Renders the NeuraUX brand, LinkedIn and marketing PNGs (and PDFs) from HTML.
 *
 *   python3 brand-assets/tools/build_logos.py     # outlined SVG logos first
 *   node brand-assets/tools/render.js             # then every raster asset
 *
 * Satoshi is read from NX_FONT_DIR (default ~/.cache/neuraux-fonts, filled by
 * build_logos.py from Fontshare). Inter is the system font. Copy comes from the
 * live site; nothing here is invented. Colours and gradients are the tokens at
 * the top of css/site.css.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..', '..');
const OUT = path.resolve(__dirname, '..');
const FONT_DIR = process.env.NX_FONT_DIR || path.join(os.homedir(), '.cache', 'neuraux-fonts');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'nx-render-'));
const url = p => 'file://' + path.resolve(ROOT, p);
const svgFile = n => fs.readFileSync(path.join(OUT, 'logo', n), 'utf8').replace(/<title>.*?<\/title>/, '');
const LOGO_W = svgFile('neuraux-logo-white.svg');
const LOGO_B = svgFile('neuraux-logo-black.svg');
const LOCK_W = svgFile('neuraux-lockup-tagline-white.svg');
const LOCK_B = svgFile('neuraux-lockup-tagline-black.svg');
const MARK_W = svgFile('neuraux-mark-white.svg');
const MARK_B = svgFile('neuraux-mark-black.svg');
const ICON = svgFile('neuraux-app-icon.svg');
const ICON_SQ = svgFile('neuraux-app-icon-square.svg');
const FAV = svgFile('neuraux-favicon.svg');
const PHOTO = url('brand-assets/photo/founder-sphamandla-xaba-800.png');
const BG = n => url(`assets/img/bg-${n}-1920.webp`);
const HERO = url('assets/img/hero-eclipse-1672.webp');
const EMAIL = 'hello@neuraux.co.za';

const GRAD = {
  violet: 'radial-gradient(80% 110% at 95% 0%, #C4B5FD 0%, #8B5CF6 12%, #6D28D9 28%, #4C1D95 50%, #2E1065 78%, #1A0B3D 100%)',
  magenta: 'radial-gradient(80% 110% at 95% 5%, #F9A8D4 0%, #EC4899 12%, #BE185D 28%, #831843 50%, #4A0726 80%, #2A0416 100%)',
  orange: 'radial-gradient(80% 110% at 100% 0%, #FED7AA 0%, #FB923C 10%, #EA580C 24%, #9A3412 44%, #4A1606 74%, #2D0C02 100%)',
  coral: 'radial-gradient(80% 110% at 98% 5%, #FECDD3 0%, #FB7185 12%, #E11D48 26%, #9F1239 46%, #520A1C 76%, #2B0510 100%)',
};

const CSS = `
@font-face{font-family:Satoshi;font-weight:400;src:url('file://${FONT_DIR}/satoshi-400.woff2') format('woff2')}
@font-face{font-family:Satoshi;font-weight:500;src:url('file://${FONT_DIR}/satoshi-500.woff2') format('woff2')}
@font-face{font-family:Satoshi;font-weight:700;src:url('file://${FONT_DIR}/satoshi-700.woff2') format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
html,body{background:transparent}
.f{position:relative;overflow:hidden;background:#0A0A0A;color:#fff;font-family:Inter,system-ui,sans-serif;
  font-feature-settings:'cv01','cv05','cv09','cv11','ss03','ss07';-webkit-font-smoothing:antialiased;line-height:1.5}
.f.light{background:#F2F2EF;color:#0B0B0C}
.d{font-family:Satoshi,Inter,sans-serif;font-weight:500;letter-spacing:-0.045em;line-height:1;text-wrap:balance}
.m{color:#999}.light .m{color:#5C5C5C}
.bg{position:absolute;inset:0;background-size:cover;background-position:center;background-repeat:no-repeat}
.abs{position:absolute}
.logo svg{display:block;height:100%;width:auto}
.logo{display:block}
.spot{border-radius:30px;color:#fff;position:relative;overflow:hidden}
.spot.abs{position:absolute}
.v{background:${GRAD.violet}}.mg{background:${GRAD.magenta}}.o{background:${GRAD.orange}}.c{background:${GRAD.coral}}
.tag{display:inline-block;border:1px solid rgba(255,255,255,.28);border-radius:6px;padding:.25em .7em;font-weight:500}
.light .tag{border-color:#C9C9C4}
.card{background:#141414;border-radius:20px}
.line{border-top:1px solid #262626}
s{text-decoration-thickness:1.5px}
.pill{display:inline-flex;align-items:center;border-radius:999px;background:#fff;color:#0A0A0A;font-weight:500}
.pill.g{background:rgba(255,255,255,.16);color:#fff}
.price{font-family:Satoshi;font-weight:500;letter-spacing:-0.04em;line-height:1}
`;

function page(w, h, body, { light = false, transparent = false, extraCss = '' } = {}) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}${extraCss}</style></head>
<body><div class="f${light ? ' light' : ''}" id="f" style="width:${w}px;height:${h}px;${transparent ? 'background:transparent;' : ''}">${body}</div></body></html>`;
}

const logo = (svg, h, style = '') => `<div class="logo abs" style="height:${h}px;${style}">${svg}</div>`;
const veil = (dir, a = .85) => `<div class="bg" style="background:linear-gradient(${dir},rgba(10,10,10,${a}) 0%,rgba(10,10,10,${a * .6}) 45%,rgba(10,10,10,0) 80%)"></div>`;

/* ---------------------------------------------------------------- assets */
const A = [];
const add = (file, w, h, html, o = {}) => A.push({ file, w, h, html, ...o });

/* ---------- Logo PNGs (transparent) ---------- */
for (const [name, svg] of [['logo-white', LOGO_W], ['logo-black', LOGO_B], ['lockup-tagline-white', LOCK_W], ['lockup-tagline-black', LOCK_B]]) {
  const m = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const ratio = +m[1] / +m[2];
  for (const W of [1000, 2400]) {
    const H = Math.round(W / ratio);
    add(`logo/png/neuraux-${name}-${W}w.png`, W, H, page(W, H, `<div class="logo" style="height:${H}px">${svg}</div>`, { transparent: true }), { transparent: true });
  }
}
for (const S of [512, 1024]) {
  add(`logo/png/neuraux-mark-white-${S}.png`, S, S, page(S, S, `<div class="logo" style="height:${S}px">${MARK_W}</div>`, { transparent: true }), { transparent: true });
  add(`logo/png/neuraux-mark-black-${S}.png`, S, S, page(S, S, `<div class="logo" style="height:${S}px">${MARK_B}</div>`, { transparent: true }), { transparent: true });
  add(`logo/png/neuraux-app-icon-${S}.png`, S, S, page(S, S, `<div class="logo" style="height:${S}px">${ICON}</div>`, { transparent: true }), { transparent: true });
}
// Logo on the brand backgrounds, ready to drop into slides or documents
add('logo/png/neuraux-logo-on-black-2400x1350.png', 2400, 1350, page(2400, 1350,
  `<div class="bg" style="background-image:url(${HERO});background-position:right center;opacity:.55"></div>${logo(LOGO_W, 150, 'left:50%;top:50%;transform:translate(-50%,-50%)')}`));
add('logo/png/neuraux-logo-on-light-2400x1350.png', 2400, 1350, page(2400, 1350,
  `${logo(LOGO_B, 150, 'left:50%;top:50%;transform:translate(-50%,-50%)')}`, { light: true }));

/* ---------- Icons ---------- */
for (const S of [16, 32, 48, 180, 192, 512]) {
  const name = S === 180 ? 'apple-touch-icon-180.png' : `favicon-${S}.png`;
  const svg = S === 180 ? ICON_SQ : S <= 48 ? FAV : ICON; // iOS rounds the corners itself; small sizes drop the ring
  add(`icons/${name}`, S, S, page(S, S, `<div class="logo" style="height:${S}px">${svg}</div>`, { transparent: true }), { transparent: S !== 180 });
}
// Maskable (Android): content inside the 80% safe circle, full-bleed canvas
add('icons/icon-maskable-512.png', 512, 512, page(512, 512,
  `<div class="logo abs" style="height:300px;left:106px;top:106px">${MARK_W}</div>`));

/* ---------- LinkedIn ---------- */
add('linkedin/company-logo-400.png', 400, 400, page(400, 400, `<div class="logo" style="height:400px">${ICON_SQ}</div>`));

add('linkedin/company-cover-1128x191.png', 1128, 191, page(1128, 191, `
  <div class="bg" style="background-image:url(${BG('eclipse')});background-size:1500px auto;background-position:right 46%;transform:scaleX(-1)"></div>
  <div class="bg" style="background:linear-gradient(270deg,rgba(10,10,10,.95) 0%,rgba(10,10,10,.8) 50%,rgba(10,10,10,.1) 90%)"></div>
  <div class="abs" style="right:56px;top:50%;transform:translateY(-50%);text-align:right">
    <div class="d" style="font-size:40px">AI experiences people actually trust.</div>
    <div class="m" style="font-size:16px;margin-top:10px;color:#BDBDBD">AI UX and conversation design for regulated businesses. Johannesburg, South Africa.</div>
  </div>`));

add('linkedin/founder-banner-1584x396.png', 1584, 396, page(1584, 396, `
  <div class="bg" style="background-image:url(${BG('eclipse')});background-position:left 40%;transform:scaleX(-1)"></div>
  <div class="bg" style="background:linear-gradient(270deg,rgba(10,10,10,.92) 0%,rgba(10,10,10,.75) 45%,rgba(10,10,10,.1) 85%)"></div>
  <div class="abs" style="right:72px;top:64px;width:860px;text-align:right">
    <div class="d" style="font-size:64px">Trust is won or lost when AI goes wrong.</div>
    <div style="font-size:20px;margin-top:22px;color:#D0D0D0">AI UX and conversation design for banks, insurers, fintechs and AI agencies.</div>
  </div>
  ${logo(LOGO_W, 26, 'right:72px;bottom:52px')}`));

add('linkedin/founder-profile-photo-800.png', 800, 800, page(800, 800,
  `<img src="${PHOTO}" width="800" height="800" style="display:block">`));

/* Square posts, 1200x1200 */
const postFoot = (light = false) => `
  <div class="abs" style="left:80px;right:80px;bottom:64px;display:flex;justify-content:space-between;align-items:center">
    <div class="logo" style="height:30px">${light ? LOGO_B : LOGO_W}</div>
    <div style="font-size:20px" class="m">AI UX and conversation design</div>
  </div>`;

add('linkedin/posts/post-01-trust-is-won-or-lost-1200.png', 1200, 1200, page(1200, 1200, `
  <div class="bg" style="background-image:url(${HERO});background-position:72% center;background-size:auto 100%"></div>
  ${veil('90deg', .92)}
  <div class="abs" style="left:80px;top:300px;width:820px">
    <div class="d" style="font-size:112px">Trust is won or lost when AI goes wrong.</div>
    <div style="font-size:26px;margin-top:40px;color:#C8C8C8;max-width:640px;line-height:1.45">When it doesn't understand, doesn't know, or shouldn't answer. We design for those moments.</div>
  </div>${postFoot()}`));

add('linkedin/posts/post-02-three-moments-1200.png', 1200, 1200, page(1200, 1200, `
  <div class="abs" style="left:80px;top:96px;width:1040px">
    <div class="d" style="font-size:76px">AI assistants can work. The experience can still fail.</div>
  </div>
  <div class="abs" style="left:80px;right:80px;top:400px;display:grid;gap:20px">
    ${[['It doesn\'t understand.', 'The request is ambiguous. A designed assistant asks the right clarifying question instead of guessing.', 'v'],
       ['It doesn\'t know.', 'The answer isn\'t certain. A designed assistant says so, shows where its information comes from, and offers a way to confirm.', 'mg'],
       ['It shouldn\'t answer.', 'The question crosses an advice boundary. A designed assistant holds the line, stays helpful, and hands over to a person.', 'o']]
      .map(([h, p, g]) => `<div class="spot ${g}" style="padding:34px 40px;border-radius:20px">
        <div class="d" style="font-size:40px;letter-spacing:-0.035em">${h}</div>
        <div style="font-size:21px;margin-top:10px;color:rgba(255,255,255,.86);max-width:780px;line-height:1.4">${p}</div></div>`).join('')}
  </div>${postFoot()}`));

add('linkedin/posts/post-03-founding-client-rate-1200.png', 1200, 1200, page(1200, 1200, `
  <div class="spot mg abs" style="left:64px;right:64px;top:64px;bottom:190px;padding:72px 72px">
    <div class="tag" style="font-size:20px">Founding client rate</div>
    <div class="d" style="font-size:84px;margin-top:36px;max-width:900px">50% off for our first 3 clients.</div>
    <div style="font-size:24px;margin-top:22px;color:rgba(255,255,255,.88)">In exchange for a case study or testimonial.</div>
    <div class="abs" style="left:72px;right:72px;bottom:72px;display:grid;grid-template-columns:1fr 1fr;gap:28px">
      <div style="background:rgba(0,0,0,.28);border-radius:20px;padding:32px 34px">
        <div style="font-size:22px;font-weight:500">AI Experience Audit</div>
        <div class="price" style="font-size:72px;margin-top:16px">R9,250</div>
        <div style="font-size:19px;margin-top:10px;color:rgba(255,255,255,.8)">Standard price <s>R18,500</s>. Two weeks.</div>
      </div>
      <div style="background:rgba(0,0,0,.28);border-radius:20px;padding:32px 34px">
        <div style="font-size:22px;font-weight:500">Conversation Design Blueprint</div>
        <div class="price" style="font-size:72px;margin-top:16px"><span style="font-size:30px;letter-spacing:-0.02em;margin-right:8px">from</span>R22,500</div>
        <div style="font-size:19px;margin-top:10px;color:rgba(255,255,255,.8)">Standard price from <s>R45,000</s>. 4 to 6 weeks.</div>
      </div>
    </div>
  </div>
  <div class="abs" style="left:80px;right:80px;bottom:64px;display:flex;justify-content:space-between;align-items:center">
    <div class="logo" style="height:30px">${LOGO_W}</div>
    <div style="font-size:20px" class="m">Fixed scope. Fixed price.</div>
  </div>`));

const SCORES = [['Clarity', 4], ['Trust', 3], ['Recovery', 2], ['Efficiency', 4], ['Tone', 4], ['Compliance safety', 4]];
add('linkedin/posts/post-04-what-an-audit-finds-1200.png', 1200, 1200, page(1200, 1200, `
  <div class="abs" style="left:80px;top:96px;width:1040px">
    <div class="d" style="font-size:88px">What an Audit finds.</div>
    <div style="font-size:24px;margin-top:22px;color:#BDBDBD;max-width:860px;line-height:1.45">Six dimensions scored from 1 to 5, and every finding backed by evidence, with what to do instead.</div>
  </div>
  <div class="card abs" style="left:80px;right:80px;top:410px;padding:44px 48px">
    <div style="display:flex;justify-content:space-between;align-items:flex-end">
      <div><div style="font-size:20px" class="m">Sample audit</div><div style="font-size:26px;font-weight:500;margin-top:4px">Overall experience</div></div>
      <div class="price" style="font-size:88px">21<span class="m" style="font-size:40px">/30</span></div>
    </div>
    <div style="margin-top:30px;display:grid;gap:18px">
      ${SCORES.map(([n, v]) => `<div style="display:grid;grid-template-columns:240px 1fr 60px;align-items:center;gap:24px;font-size:21px">
        <div>${n}</div><div style="height:8px;border-radius:8px;background:#262626;overflow:hidden"><div style="width:${v * 20}%;height:100%;background:#fff;border-radius:8px"></div></div>
        <div style="text-align:right" class="m">${v}/5</div></div>`).join('')}
    </div>
    <div style="margin-top:28px;font-size:18px" class="m">Illustrative example, not a client result.</div>
  </div>${postFoot()}`));

const IND = [['Banking & Financial Services', 'Account, card and lending conversations, where accuracy and advice boundaries matter.'],
  ['Insurance', 'Claims, policy and cover conversations, often with someone who is already stressed.'],
  ['Fintech & Payments', 'Onboarding and payment conversations, at the moments that involve money.'],
  ['AI & Automation Agencies', 'Conversation design under your brand, inside the assistants you build for clients.']];
const WARM = ['#8B5CF6', '#EC4899', '#FB923C', '#FB7185'];
add('linkedin/posts/post-05-industries-1200.png', 1200, 1200, page(1200, 1200, `
  <div class="abs" style="left:80px;top:96px;width:1040px">
    <div class="d" style="font-size:88px">Industries we design for.</div>
    <div style="font-size:24px;margin-top:22px;color:#BDBDBD;max-width:860px;line-height:1.45">We design AI conversations for sectors where a wrong answer costs money, trust or compliance.</div>
  </div>
  <div class="abs" style="left:80px;right:80px;top:420px;display:grid;grid-template-columns:1fr 1fr;gap:20px">
    ${IND.map(([h, p], i) => `<div class="card" style="padding:36px 36px 40px;height:270px;position:relative;overflow:hidden">
      <div style="position:absolute;right:-120px;top:-120px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,${WARM[i]}55 0%,transparent 65%)"></div>
      <div class="d" style="font-size:36px;letter-spacing:-0.035em;line-height:1.1;position:relative;max-width:380px">${h}</div>
      <div style="font-size:20px;margin-top:16px;color:#A8A8A8;line-height:1.45;position:relative">${p}</div></div>`).join('')}
  </div>${postFoot()}`));

add('linkedin/posts/post-06-for-agencies-1200.png', 1200, 1200, page(1200, 1200, `
  <div class="spot o abs" style="left:64px;right:64px;top:64px;bottom:190px;padding:72px">
    <div class="tag" style="font-size:20px">For AI automation agencies</div>
    <div class="abs" style="left:72px;right:72px;bottom:72px">
      <div class="d" style="font-size:96px">You build the AI. We make it feel right.</div>
      <div style="font-size:25px;margin-top:28px;color:rgba(255,255,255,.9);max-width:820px;line-height:1.45">The conversation design team your agency doesn't have to hire. We work white-label, under your brand, inside your projects.</div>
    </div>
  </div>
  <div class="abs" style="left:80px;right:80px;bottom:64px;display:flex;justify-content:space-between;align-items:center">
    <div class="logo" style="height:30px">${LOGO_W}</div>
    <div style="font-size:20px" class="m">Book a partner call</div>
  </div>`));

add('linkedin/posts/post-07-founder-1200.png', 1200, 1200, page(1200, 1200, `
  <div class="spot v abs" style="left:64px;right:64px;top:64px;bottom:190px;padding:72px">
    <img src="${PHOTO}" width="220" height="220" style="display:block;border-radius:50%;object-fit:cover;border:1px solid rgba(255,255,255,.32)">
    <div style="margin-top:28px;font-size:30px;font-weight:600;letter-spacing:-0.02em">Sphamandla Xaba</div>
    <div style="font-size:21px;color:rgba(255,255,255,.8);margin-top:4px">Founder &amp; AI UX Lead</div>
    <div class="abs" style="left:72px;right:72px;bottom:72px">
      <div class="d" style="font-size:80px">Founder-led. You work with the person doing the work.</div>
      <div style="font-size:24px;margin-top:24px;color:rgba(255,255,255,.88)">No account managers and no hand-offs to a junior team.</div>
    </div>
  </div>
  <div class="abs" style="left:80px;right:80px;bottom:64px;display:flex;justify-content:space-between;align-items:center">
    <div class="logo" style="height:30px">${LOGO_W}</div>
    <div style="font-size:20px" class="m">Johannesburg, South Africa</div>
  </div>`));

const DATA = ['POPIA-aware design and data handling', 'Anonymised transcripts only', 'Business-tier AI tools, never trained on client data',
  'Project files deleted 90 days after close', 'NDAs on request', 'AI-free scope agreed in writing, on request'];
add('linkedin/posts/post-08-human-judgment-1200.png', 1200, 1200, page(1200, 1200, `
  <div class="bg" style="background-image:url(${BG('orbit')});opacity:.6"></div>
  ${veil('180deg', .9)}
  <div class="abs" style="left:80px;top:96px;width:1000px">
    <div class="d" style="font-size:88px">Human judgment. Careful with your data.</div>
    <div style="font-size:24px;margin-top:24px;color:#C8C8C8;max-width:900px;line-height:1.45">AI tools speed up our analysis and drafting. A human designer makes every design decision and signs off every deliverable.</div>
  </div>
  <div class="abs" style="left:80px;right:80px;top:560px">
    ${DATA.map(t => `<div class="line" style="padding:20px 0;font-size:24px">${t}</div>`).join('')}
  </div>${postFoot()}`));

const bubble = (who, text, style = '') => `<div style="display:grid;grid-template-columns:150px 1fr;gap:20px;padding:18px 0;border-top:1px solid #262626;${style}">
  <div class="m" style="font-size:18px">${who}</div><div style="font-size:21px;line-height:1.45">${text}</div></div>`;
add('linkedin/posts/post-09-finding-r03-1200.png', 1200, 1200, page(1200, 1200, `
  <div class="abs" style="left:80px;top:96px;width:1040px">
    <div class="d" style="font-size:76px">A dead end is a design decision.</div>
  </div>
  <div class="card abs" style="left:80px;right:80px;top:290px;padding:40px 44px">
    <div style="display:flex;gap:12px;align-items:center;font-size:18px">
      <span class="tag" style="border-color:#3A3A3A">Finding R-03</span><span class="tag" style="border-color:#3A3A3A">Recovery</span><span class="tag" style="border-color:#3A3A3A">High severity</span>
    </div>
    <div style="font-size:22px;margin-top:22px;line-height:1.45;max-width:900px">The assistant cannot answer this request, but does not explain why or provide a clear human route.</div>
    <div style="margin-top:22px">
      ${bubble('User', 'I want to add my partner as a joint account holder.')}
      ${bubble('Assistant', "Sorry, I can't help with that. Is there anything else I can help you with?")}
      ${bubble('Redesigned', "I can't add a joint account holder in chat, because it needs identity checks for both of you. I can send the list of documents you'll need, or connect you with a consultant now. Which would you prefer?", 'color:#fff')}
    </div>
    <div style="margin-top:16px;font-size:18px" class="m">Illustrative example, not a client result.</div>
  </div>${postFoot()}`));

/* Carousel, 1080x1350 (LinkedIn document post) */
const CAR = [];
const carFoot = n => `<div class="abs" style="left:72px;right:72px;bottom:60px;display:flex;justify-content:space-between;align-items:center">
  <div class="logo" style="height:26px">${LOGO_W}</div><div class="m" style="font-size:19px">${n} / 5</div></div>`;
CAR.push(page(1080, 1350, `
  <div class="bg" style="background-image:url(${url('assets/img/hero-eclipse-portrait.webp')});background-position:center"></div>
  ${veil('0deg', .95)}
  <div class="abs" style="left:72px;right:72px;bottom:190px">
    <div class="d" style="font-size:110px">Trust is won or lost when AI goes wrong.</div>
    <div style="font-size:27px;margin-top:34px;color:#CFCFCF;line-height:1.45;max-width:820px">Three moments every AI assistant needs to be designed for.</div>
  </div>${carFoot(1)}`));
const MOMENTS = [
  ['It doesn\'t understand.', 'Ambiguous request', 'Fintech onboarding', 'I need to change my details.', 'Your details have been updated.',
    'Which details would you like to change: your contact details, your banking details, or your ID document?', 'Clarify before acting', 'v'],
  ['It doesn\'t know.', 'Uncertain answer', 'Account query', "What's the fee if I withdraw early?", 'The early withdrawal fee is 2%.',
    "Fees depend on your product, so I can't confirm yours here. The standard fees are in the published fee schedule. A consultant can confirm the exact amount for your account.", 'State confidence, cite the source, offer a check', 'mg'],
  ['It shouldn\'t answer.', 'Sensitive request', 'Insurance claims', 'Will my policy cover this burst geyser?', 'Yes, burst geysers are covered.',
    "I can't confirm cover for your claim here, because it depends on your policy and the assessor's findings. I can explain what most home policies say about geysers, or connect you with a claims consultant.", 'Safe boundary, then human handoff', 'o']];
MOMENTS.forEach(([h, kind, ctx, user, bad, good, pattern, g], i) => CAR.push(page(1080, 1350, `
  <div class="spot ${g} abs" style="left:56px;right:56px;top:56px;height:380px;padding:56px">
    <div style="font-size:21px;color:rgba(255,255,255,.85)">${kind}. ${ctx}.</div>
    <div class="d abs" style="left:56px;bottom:52px;font-size:86px">${h}</div>
  </div>
  <div class="abs" style="left:72px;right:72px;top:500px">
    <div class="m" style="font-size:19px">User says</div>
    <div style="font-size:30px;margin-top:8px;line-height:1.35">${user}</div>
    <div class="line" style="margin-top:30px;padding-top:26px"><div class="m" style="font-size:19px">Without design</div>
      <div style="font-size:27px;margin-top:8px;line-height:1.4;color:#8A8A8A"><s style="text-decoration-thickness:2px">${bad}</s></div></div>
    <div class="line" style="margin-top:30px;padding-top:26px"><div class="m" style="font-size:19px">Designed response</div>
      <div style="font-size:27px;margin-top:8px;line-height:1.45">${good}</div></div>
    <div style="margin-top:34px"><span class="tag" style="font-size:20px;border-color:#3A3A3A">${pattern}</span></div>
  </div>${carFoot(i + 2)}`)));
CAR.push(page(1080, 1350, `
  <div class="bg" style="background-image:url(${BG('horizon')});background-position:center bottom"></div>
  ${veil('180deg', .92)}
  <div class="abs" style="left:72px;right:72px;top:150px">
    <div class="d" style="font-size:104px">NeuraUX designs for those moments.</div>
    <div style="font-size:27px;margin-top:34px;color:#CFCFCF;line-height:1.45;max-width:840px">First we find where your assistant breaks, then we design what it should do instead.</div>
    <div style="margin-top:56px;display:flex;gap:16px;align-items:center">
      <span class="pill" style="font-size:24px;padding:20px 34px">Book a free 30-min call</span>
    </div>
    <div style="margin-top:28px;font-size:24px;color:#CFCFCF">${EMAIL}</div>
  </div>${carFoot(5)}`));
CAR.forEach((html, i) => add(`linkedin/carousel/when-ai-goes-wrong-${i + 1}.png`, 1080, 1350, html, { pdf: 'linkedin/carousel/when-ai-goes-wrong-carousel.pdf' }));

/* ---------- Marketing ---------- */
// Open Graph share images, one per page (1200x630)
const OG = [['home', 'Trust is won or lost when AI goes wrong.', 'AI UX and conversation design. Johannesburg, South Africa.', 'hero'],
  ['services', 'Diagnose first. Then design it right.', 'AI Experience Audit and Conversation Design Blueprint. Fixed scope, fixed price.', 'eclipse'],
  ['ai-experience-audit', 'Find where your AI experience loses trust.', 'AI Experience Audit. Two weeks, six dimensions, every finding backed by evidence.', 'crescent'],
  ['ai-experience-blueprint', 'Design the experience around your AI, not just the AI itself.', 'Conversation Design Blueprint. A build-ready design your team can implement directly.', 'orbit'],
  ['agencies', 'You build the AI. We make it feel right.', 'White-label conversation design for AI automation agencies.', 'horizon'],
  ['how-we-work', 'Clear scope. Human judgment. Careful with your data.', 'How we work, how we use AI, and how we handle your data.', 'orbit'],
  ['about', 'AI experiences people actually trust.', 'A founder-led AI UX and conversation design consultancy in Johannesburg.', 'eclipse'],
  ['contact', "Let's look at your AI experience.", 'Book a free 30-minute call. We reply within one working day.', 'horizon'],
  ['case-studies', 'Case studies. The work, end to end.', 'How we design an AI conversation, from the problem to the prototype.', 'crescent']];
OG.forEach(([slug, h, sub, bg]) => add(`marketing/og/og-${slug}-1200x630.png`, 1200, 630, page(1200, 630, `
  <div class="bg" style="background-image:url(${bg === 'hero' ? HERO : BG(bg)});background-position:${bg === 'horizon' ? 'center bottom' : 'right center'};${bg === 'hero' ? 'background-size:auto 100%;' : ''}"></div>
  ${veil('90deg', .92)}
  <div class="bg" style="background:linear-gradient(0deg,rgba(10,10,10,.9) 0%,rgba(10,10,10,0) 32%)"></div>
  ${logo(LOGO_W, 26, 'left:80px;top:72px')}
  <div class="abs" style="left:80px;top:200px;width:820px"><div class="d" style="font-size:${h.length > 44 ? 64 : 76}px">${h}</div></div>
  <div class="abs m" style="left:80px;bottom:72px;font-size:21px;color:#B5B5B5;max-width:640px;line-height:1.45">${sub}</div>`)));

// Email signature banner (display at 600x150)
add('marketing/email-signature-1200x300.png', 1200, 300, page(1200, 300, `
  <div class="bg" style="background-image:url(${HERO});background-position:right center;background-size:auto 260%;opacity:.75"></div>
  ${veil('90deg', .95)}
  <img class="abs" src="${PHOTO}" width="150" height="150" style="left:56px;top:75px;border-radius:50%;object-fit:cover">
  <div class="abs" style="left:240px;top:72px">
    <div style="font-size:38px;font-weight:600;letter-spacing:-0.02em">Sphamandla Xaba</div>
    <div style="font-size:25px;color:#BDBDBD;margin-top:2px">Founder &amp; AI UX Lead</div>
    <div style="font-size:25px;margin-top:22px">${EMAIL}</div>
  </div>
  ${logo(LOGO_W, 36, 'right:64px;top:80px')}
  <div class="abs m" style="right:64px;bottom:76px;font-size:22px;color:#B5B5B5">AI experiences people actually trust.</div>`));

// Business card, 90x50mm at 300dpi (1063x591)
add('marketing/business-card-front-90x50mm.png', 1063, 591, page(1063, 591, `
  <div class="bg" style="background-image:url(${HERO});background-position:right center;background-size:auto 120%;opacity:.8"></div>
  ${veil('90deg', .9)}
  ${logo(LOGO_W, 46, 'left:84px;top:50%;transform:translateY(-50%)')}`));
add('marketing/business-card-back-90x50mm.png', 1063, 591, page(1063, 591, `
  <div class="abs" style="left:84px;top:84px">
    <div style="font-size:44px;font-weight:600;letter-spacing:-0.02em">Sphamandla Xaba</div>
    <div style="font-size:28px;color:#BDBDBD;margin-top:4px">Founder &amp; AI UX Lead</div>
  </div>
  <div class="abs" style="left:84px;bottom:84px;font-size:27px;line-height:1.55">${EMAIL}<br><span class="m">Johannesburg, South Africa</span></div>
  <div class="logo abs" style="right:84px;bottom:92px;height:56px">${MARK_W}</div>`));

// Video call background and presentation slides (1920x1080)
add('marketing/video-call-background-1920x1080.png', 1920, 1080, page(1920, 1080, `
  <div class="bg" style="background-image:url(${BG('eclipse')});background-position:center"></div>
  <div class="bg" style="background:rgba(10,10,10,.25)"></div>
  ${logo(LOGO_W, 34, 'right:80px;top:72px')}`));
add('marketing/slide-title-1920x1080.png', 1920, 1080, page(1920, 1080, `
  <div class="bg" style="background-image:url(${HERO});background-position:right center;background-size:auto 100%"></div>
  ${veil('90deg', .92)}
  ${logo(LOGO_W, 34, 'left:120px;top:104px')}
  <div class="abs" style="left:120px;top:380px;width:1100px">
    <div class="d" style="font-size:136px">Trust is won or lost when AI goes wrong.</div>
  </div>
  <div class="abs m" style="left:120px;bottom:104px;font-size:28px;color:#B5B5B5">AI UX and conversation design. Johannesburg, South Africa.</div>`));
add('marketing/slide-section-1920x1080.png', 1920, 1080, page(1920, 1080, `
  <div class="spot v abs" style="left:64px;right:64px;top:64px;bottom:64px;padding:104px">
    <div class="tag" style="font-size:26px">Section</div>
    <div class="d abs" style="left:104px;bottom:104px;font-size:150px;max-width:1300px">Diagnose first. Then design it right.</div>
  </div>`));
add('marketing/slide-content-light-1920x1080.png', 1920, 1080, page(1920, 1080, `
  ${logo(LOGO_B, 30, 'left:120px;top:96px')}
  <div class="abs" style="left:120px;top:250px;width:1500px">
    <div class="d" style="font-size:96px">AI assistants can work. The experience can still fail.</div>
    <div style="font-size:32px;margin-top:40px;line-height:1.45;max-width:1300px;color:#3D3D3D">Most AI assistants are built to function, not to be understood. In financial services, insurance and other regulated sectors, a confident wrong answer is more than frustrating. It's a risk.</div>
  </div>
  <div class="abs m" style="left:120px;bottom:96px;font-size:24px">NeuraUX</div>`, { light: true }));

/* One-pagers, A4 (rendered at 2x: 2480x3508 PNG, plus a vector PDF) */
const A4W = 1240, A4H = 1754;
const onepager = ({ grad, kicker, title, lead, price, was, terms, cols, foot }) => page(A4W, A4H, `
  <div class="spot ${grad} abs" style="left:64px;right:64px;top:64px;height:620px;padding:72px">
    ${logo(LOGO_W, 30, 'left:72px;top:72px')}
    <div class="abs" style="left:72px;right:72px;bottom:72px">
      <div style="font-size:22px;color:rgba(255,255,255,.85)">${kicker}</div>
      <div class="d" style="font-size:84px;margin-top:18px">${title}</div>
      <div style="font-size:24px;margin-top:24px;line-height:1.45;color:rgba(255,255,255,.9);max-width:900px">${lead}</div>
    </div>
  </div>
  <div class="abs" style="left:72px;right:72px;top:740px;display:grid;grid-template-columns:400px 1fr;gap:64px">
    <div>
      <div style="font-size:18px;line-height:1.45" class="m">Founding client rate: 50% off for our first 3 clients, in exchange for a case study or testimonial.</div>
      <div class="price" style="font-size:88px;margin-top:20px">${price}</div>
      <div style="font-size:19px;margin-top:12px" class="m">${was}</div>
      <div style="font-size:19px;margin-top:22px;line-height:1.5">${terms}</div>
    </div>
    <div style="display:grid;gap:36px">${cols.map(([h, items]) => `<div><div style="font-size:22px;font-weight:600;letter-spacing:-0.01em">${h}</div>
      <div style="margin-top:10px">${items.map(t => `<div class="line" style="padding:11px 0;font-size:18.5px;line-height:1.4;color:#D6D6D6">${t}</div>`).join('')}</div></div>`).join('')}</div>
  </div>
  <div class="abs" style="left:72px;right:72px;bottom:64px;display:flex;justify-content:space-between;align-items:flex-end;border-top:1px solid #262626;padding-top:28px">
    <div style="font-size:20px;line-height:1.5"><span style="font-weight:600">${foot}</span><br><span class="m">${EMAIL}</span></div>
    <div class="m" style="font-size:18px;text-align:right;line-height:1.5">AI UX and conversation design<br>Johannesburg, South Africa</div>
  </div>`);
add('marketing/one-pagers/neuraux-ai-experience-audit-A4.png', A4W, A4H, onepager({
  grad: 'c', kicker: 'AI Experience Audit', title: 'Know exactly what\'s failing your users, and what to fix first.',
  lead: 'A two-week diagnostic of one AI experience on one channel: where it loses trust, creates friction, or needs a person.',
  price: 'R9,250', was: 'Standard price <s>R18,500</s>', terms: 'Fixed price. 50% on signing, 50% on delivery. Two weeks. One AI experience, one channel.',
  cols: [['What we review', ['Up to 200 anonymised conversations', 'Up to 15 core tasks, walked through end to end', 'Trust and transparency: AI disclosure, confidence, sources, human handoff', 'Failures and recovery, tone and brand voice', 'Compliance-sensitive moments: advice boundaries, POPIA, disclaimers']],
    ['What you get', ['A report with findings ranked by severity, each with evidence and a fix', 'A scorecard across six dimensions: Clarity, Trust, Recovery, Efficiency, Tone, Compliance safety', 'A prioritised fix list, separating quick wins from structural changes', 'A recorded readout']],
    ['Not included', ['Redesign, user testing with real participants, technical fixes, prompt engineering']]],
  foot: 'Book an Audit' }), { scale: 2, pdfSelf: true });
add('marketing/one-pagers/neuraux-conversation-design-blueprint-A4.png', A4W, A4H, onepager({
  grad: 'v', kicker: 'Conversation Design Blueprint', title: 'A build-ready design for an AI assistant your team can implement directly.',
  lead: 'NeuraUX designs the experience. Your team or agency builds it.',
  price: '<span style="font-size:34px;letter-spacing:-0.02em;margin-right:10px">from</span>R22,500', was: 'Standard price from <s>R45,000</s>',
  terms: 'Core R22,500 (1 use case, 4 weeks). Extended R27,500 (2 use cases, 5 weeks). Full R32,500 (3 use cases, 6 weeks). Payment 40 / 30 / 30.',
  cols: [['What we design', ['Assistant persona and voice', 'Conversation architecture and detailed flows, including edge cases', 'Trust patterns: disclosure, uncertainty, sources, advice boundaries, POPIA consent', 'Human handoff', '15 to 25 sample dialogues per use case, and a developer handover pack']],
    ['Included', ['Internal walkthrough testing with 3 to 5 staff', 'One revision round and a 90-minute handover', 'Two weeks of email support', 'The Audit fee is credited in full toward a Blueprint signed within 30 days of the readout']],
    ['Not included', ['Building or integrating the assistant, model selection, final production prompts']]],
  foot: 'Discuss a Blueprint' }), { scale: 2, pdfSelf: true });
add('marketing/one-pagers/neuraux-agency-partnership-A4.png', A4W, A4H, page(A4W, A4H, `
  <div class="spot o abs" style="left:64px;right:64px;top:64px;height:620px;padding:72px">
    ${logo(LOGO_W, 30, 'left:72px;top:72px')}
    <div class="abs" style="left:72px;right:72px;bottom:72px">
      <div style="font-size:22px;color:rgba(255,255,255,.85)">White-label partnership for agencies</div>
      <div class="d" style="font-size:96px;margin-top:18px">You build the AI. We make it feel right.</div>
      <div style="font-size:24px;margin-top:24px;line-height:1.45;color:rgba(255,255,255,.9);max-width:920px">NeuraUX is the conversation design team your agency doesn't have to hire. We work white-label, under your brand, inside your projects.</div>
    </div>
  </div>
  <div class="abs" style="left:72px;right:72px;top:740px;display:grid;grid-template-columns:400px 1fr;gap:64px">
    <div>
      <div style="font-size:19px" class="m">Two-day review</div>
      <div class="price" style="font-size:80px;margin-top:12px">R15,000</div>
      <div style="font-size:19px;margin-top:10px;line-height:1.5" class="m">A review of a bot you're about to hand over.</div>
      <div style="font-size:19px;margin-top:40px" class="m">Day rate</div>
      <div class="price" style="font-size:80px;margin-top:12px">R7,500</div>
      <div style="font-size:19px;margin-top:10px;line-height:1.5" class="m">Two-day minimum. Fixed project quotes are based on the day rate.</div>
    </div>
    <div style="display:grid;gap:36px">
      ${[['What we do', ['Conversation flows and edge cases', 'Persona and voice', 'Pre-handover reviews', 'Handoff and recovery design', 'Developer-ready specs and sample dialogues', 'Joining client workshops as part of your team']],
         ['How it works', ['1. Partner call', '2. NDA and terms', '3. First project: a 2-day review of a bot you\'re about to hand over', '4. Ongoing: book days as needed, or reserve monthly capacity']],
         ['Our commitments', ['Your brand and your client relationship', 'No poaching of clients or staff', 'Confidential by default, with POPIA-aware data handling']]]
        .map(([h, items]) => `<div><div style="font-size:22px;font-weight:600;letter-spacing:-0.01em">${h}</div><div style="margin-top:10px">${items.map(t => `<div class="line" style="padding:11px 0;font-size:18.5px;line-height:1.4;color:#D6D6D6">${t}</div>`).join('')}</div></div>`).join('')}
    </div>
  </div>
  <div class="abs" style="left:72px;right:72px;bottom:64px;display:flex;justify-content:space-between;align-items:flex-end;border-top:1px solid #262626;padding-top:28px">
    <div style="font-size:20px;line-height:1.5"><span style="font-weight:600">Book a partner call</span><br><span class="m">${EMAIL}</span></div>
    <div class="m" style="font-size:18px;text-align:right;line-height:1.5">AI UX and conversation design<br>Johannesburg, South Africa</div>
  </div>`), { scale: 2, pdfSelf: true });

/* ---------- Brand guidelines (1920x1080 pages + one PDF) ---------- */
const G = [];
const gHead = (n, h, light = false) => `${logo(light ? LOGO_B : LOGO_W, 24, 'left:96px;top:72px')}
  <div class="abs m" style="right:96px;top:72px;font-size:18px">Brand guidelines, ${n} / 6</div>
  <div class="d abs" style="left:96px;top:150px;font-size:72px">${h}</div>`;
G.push(page(1920, 1080, `
  <div class="bg" style="background-image:url(${HERO});background-position:right center;background-size:auto 100%"></div>
  ${veil('90deg', .92)}
  ${logo(LOGO_W, 40, 'left:120px;top:110px')}
  <div class="abs" style="left:120px;top:400px;width:1000px">
    <div class="d" style="font-size:128px">Brand guidelines.</div>
    <div style="font-size:30px;margin-top:36px;color:#C8C8C8;line-height:1.45">AI experiences people actually trust.</div>
  </div>
  <div class="abs m" style="left:120px;bottom:110px;font-size:22px">December 2026</div>`));
G.push(page(1920, 1080, `${gHead(2, 'Logo')}
  <div class="abs" style="left:96px;top:290px;width:1728px;display:grid;grid-template-columns:1fr 1fr;gap:24px">
    <div class="card" style="height:330px;position:relative;background:#0A0A0A;border:1px solid #262626">
      <div class="logo abs" style="height:72px;left:50%;top:50%;transform:translate(-50%,-50%)">${LOGO_W}</div>
      <div class="abs m" style="left:28px;bottom:22px;font-size:17px">Primary, on dark</div></div>
    <div class="card" style="height:330px;position:relative;background:#F2F2EF">
      <div class="logo abs" style="height:72px;left:50%;top:50%;transform:translate(-50%,-50%)">${LOGO_B}</div>
      <div class="abs" style="left:28px;bottom:22px;font-size:17px;color:#5C5C5C">On light</div></div>
  </div>
  <div class="abs" style="left:96px;top:650px;width:1728px;display:grid;grid-template-columns:repeat(4,1fr);gap:24px">
    <div class="card" style="height:250px;position:relative"><div class="logo abs" style="height:120px;left:50%;top:44%;transform:translate(-50%,-50%)">${ICON}</div>
      <div class="abs m" style="left:24px;bottom:18px;font-size:16px">App icon and avatar</div></div>
    <div class="card" style="height:250px;position:relative"><div class="logo abs" style="height:96px;left:50%;top:44%;transform:translate(-50%,-50%)">${MARK_W}</div>
      <div class="abs m" style="left:24px;bottom:18px;font-size:16px">The eclipse mark</div></div>
    <div class="card" style="height:250px;padding:28px;font-size:18px;line-height:1.5;color:#D6D6D6"><div style="font-weight:600;color:#fff">Clear space</div>Keep at least the mark's width free on every side of the logo.<div style="font-weight:600;color:#fff;margin-top:14px">Minimum size</div>Logo 96px wide on screen, 25mm in print.</div>
    <div class="card" style="height:250px;padding:28px;font-size:18px;line-height:1.5;color:#D6D6D6"><div style="font-weight:600;color:#fff">Don't</div>Recolour it, add effects, stretch it, rebuild the wordmark in another font, or place it on a busy image without a dark veil.</div>
  </div>`));
const SW = [['Canvas', '#0A0A0A', '--black'], ['Surface 1', '#141414', '--charcoal'], ['Surface 2', '#1F1F1F', '--surface-2'], ['Line', '#262626', '--line'],
  ['Ink', '#FFFFFF', '--white'], ['Muted', '#999999', '--grey-300'], ['Silver', '#C7CBD1', '--silver'], ['Accent', '#0099FF', '--accent']];
G.push(page(1920, 1080, `${gHead(3, 'Colour')}
  <div class="abs" style="left:96px;top:290px;width:1728px;display:grid;grid-template-columns:repeat(8,1fr);gap:16px">
    ${SW.map(([n, hex, tok]) => `<div><div style="height:300px;border-radius:20px;background:${hex};border:1px solid #262626"></div>
      <div style="margin-top:16px;font-size:20px;font-weight:600">${n}</div><div class="m" style="font-size:17px;margin-top:2px">${hex}<br>${tok}</div></div>`).join('')}
  </div>
  <div class="abs" style="left:96px;top:800px;width:1500px;font-size:21px;line-height:1.55;color:#D6D6D6">
    A near-black canvas with depth from surface lift, not borders. Hierarchy is binary: ink or muted.
    Sky blue is the only chromatic accent, for links, focus and selection only. Never a fill or a button colour.
    On light backgrounds it darkens to #0057A8. Silver is for prices.
  </div>`));
G.push(page(1920, 1080, `${gHead(4, 'Spotlight gradients')}
  <div class="abs" style="left:96px;top:290px;width:1728px;display:grid;grid-template-columns:repeat(4,1fr);gap:24px">
    ${[['v', 'Violet', '#C4B5FD to #1A0B3D'], ['mg', 'Magenta', '#F9A8D4 to #2A0416'], ['o', 'Orange', '#FED7AA to #2D0C02'], ['c', 'Coral', '#FECDD3 to #2B0510']]
      .map(([g, n, r]) => `<div class="spot ${g}" style="height:460px;padding:36px;position:relative"><div class="abs" style="left:36px;bottom:34px"><div class="d" style="font-size:44px">${n}</div><div style="font-size:17px;margin-top:8px;color:rgba(255,255,255,.8)">${r}</div></div></div>`).join('')}
  </div>
  <div class="abs" style="left:96px;top:810px;width:1500px;font-size:21px;line-height:1.55;color:#D6D6D6">
    The brand's one splash of colour. Use them for large cards with 30px corners, never as full-page backgrounds.
    Text on them is white and sits on the deep part of the gradient, away from the bright corner.
  </div>`));
G.push(page(1920, 1080, `${gHead(5, 'Typography')}
  <div class="abs" style="left:96px;top:290px;width:860px">
    <div class="m" style="font-size:18px">Display: Satoshi Medium, tracking about -5%</div>
    <div class="d" style="font-size:120px;margin-top:20px">Trust is won or lost.</div>
    <div class="m" style="font-size:18px;margin-top:40px">Card titles</div>
    <div class="d" style="font-size:44px;letter-spacing:-0.031em;margin-top:10px">Conversation Design Blueprint</div>
  </div>
  <div class="abs" style="left:1040px;top:290px;width:780px">
    <div class="m" style="font-size:18px">Body: Inter, 16px at 1.5, leads 18px</div>
    <div style="font-size:30px;line-height:1.45;margin-top:20px">NeuraUX audits and designs AI experiences for South African banks, insurers, fintechs and other regulated businesses.</div>
    <div class="line" style="margin-top:44px;padding-top:28px;font-size:19px;line-height:1.6;color:#D6D6D6">
      Sentence case everywhere. No all-caps labels above headings, no single coloured word in a headline, no monospace, no emoji.
    </div>
  </div>`));
G.push(page(1920, 1080, `${gHead(6, 'Imagery and voice')}
  <div class="abs" style="left:96px;top:290px;width:820px;display:grid;grid-template-columns:1fr 1fr;gap:16px">
    ${['eclipse', 'crescent', 'horizon', 'orbit'].map(n => `<div style="height:220px;border-radius:20px;background:url(${BG(n)}) center/cover"></div>`).join('')}
    <div class="m" style="font-size:18px;grid-column:span 2;margin-top:6px;line-height:1.5">Rim-lit, monochrome space imagery. No stock photos of robots, brains, circuits or handshakes.</div>
  </div>
  <div class="abs" style="left:1000px;top:290px;width:820px">
    <div style="font-size:24px;font-weight:600">How we sound</div>
    ${['Plain, direct and calm. Serious, never hype.', 'Short sentences, active voice, specific nouns.', 'Buttons say exactly what happens: Book an Audit, Discuss a Blueprint.', '"AI assistant" or "AI experience", not "bot", with clients.', 'POPIA-aware, never "POPIA compliant" or "certified".', 'South African English and rand formatting: R18,500.']
      .map(t => `<div class="line" style="padding:16px 0;font-size:21px;color:#D6D6D6">${t}</div>`).join('')}
  </div>`));
G.forEach((html, i) => add(`branding/brand-guidelines-${i + 1}.png`, 1920, 1080, html, { pdf: 'branding/neuraux-brand-guidelines.pdf' }));

/* ---------------------------------------------------------------- render */
(async () => {
  const only = process.argv[2];
  const br = await chromium.launch();
  const ctx1 = await br.newContext({ deviceScaleFactor: 1 });
  const ctx2 = await br.newContext({ deviceScaleFactor: 2 });
  const pdfGroups = {};
  let n = 0;
  for (const a of A) {
    if (only && !a.file.includes(only)) continue;
    const htmlPath = path.join(TMP, `a${n++}.html`);
    fs.writeFileSync(htmlPath, a.html);
    const page = await (a.scale === 2 ? ctx2 : ctx1).newPage({ viewport: { width: a.w, height: a.h } });
    await page.goto('file://' + htmlPath);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => [...document.images].every(i => i.complete));
    const ok = await page.evaluate(async () => (await document.fonts.load('500 40px Satoshi')).length > 0);
    if (!ok) throw new Error('Satoshi did not load: set NX_FONT_DIR');
    const out = path.join(OUT, a.file);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await page.locator('#f').screenshot({ path: out, omitBackground: !!a.transparent });
    if (a.pdfSelf) {
      await page.pdf({ path: out.replace(/\.png$/, '.pdf'), width: `${a.w}px`, height: `${a.h}px`, printBackground: true, pageRanges: '1' });
    }
    if (a.pdf) (pdfGroups[a.pdf] = pdfGroups[a.pdf] || []).push(htmlPath + '|' + a.w + '|' + a.h);
    await page.close();
    console.log('wrote', a.file);
  }
  // Multi-page PDFs (carousel, guidelines): one vector page per slide
  for (const [file, pages] of Object.entries(pdfGroups)) {
    const [, w, h] = pages[0].split('|');
    const bodies = pages.map(p => fs.readFileSync(p.split('|')[0], 'utf8').match(/<body>([\s\S]*)<\/body>/)[1]);
    const doc = `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}@page{size:${w}px ${h}px;margin:0}.f{page-break-after:always}</style></head><body>${bodies.join('')}</body></html>`;
    const p = path.join(TMP, 'doc.html'); fs.writeFileSync(p, doc);
    const page = await ctx1.newPage({ viewport: { width: +w, height: +h } });
    await page.goto('file://' + p); await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => [...document.images].every(i => i.complete));
    await page.pdf({ path: path.join(OUT, file), width: `${w}px`, height: `${h}px`, printBackground: true });
    await page.close();
    console.log('wrote', file);
  }
  await br.close();
  fs.rmSync(TMP, { recursive: true, force: true });
})();
