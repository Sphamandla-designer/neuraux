# NeuraUX brand assets

Marketing, LinkedIn and branding files, all built from the live site's colours, gradients, imagery, fonts (Satoshi and Inter) and approved copy. Nothing in them is invented: every headline, price and list comes from the website.

The SVG logos have their text converted to outlines, so they work in any tool without the fonts installed.

## logo/

| File | Use |
| --- | --- |
| `neuraux-logo-white.svg`, `-black.svg` | Primary logo: the eclipse mark and the "NeuraUX" wordmark. White on dark backgrounds, black on light ones |
| `neuraux-lockup-tagline-white.svg`, `-black.svg` | Logo with "AI experiences people actually trust." |
| `neuraux-mark-white.svg`, `-black.svg` | The eclipse mark on its own |
| `neuraux-app-icon.svg`, `-square.svg` | The mark on the black canvas, rounded or square: avatars, app icons |
| `neuraux-favicon.svg` | Small-size icon (no corona ring, larger crescent) for 16 to 48px |
| `png/` | Transparent PNGs of each logo at 1000px and 2400px wide, marks and icons at 512 and 1024px, plus the logo centred on a dark and a light 2400x1350 background |

**Clear space:** keep at least the mark's width free on every side. **Minimum size:** logo 96px wide on screen, 25mm in print; below that, use the mark or app icon. These two rules are new proposals, not taken from the brand file.

## icons/

`favicon.ico` (16, 32 and 48px in one file), `favicon.svg`, `favicon-16/32/48.png`, `apple-touch-icon-180.png`, `favicon-192/512.png` (Android and PWA) and `icon-maskable-512.png` (Android adaptive icon, content inside the safe zone). The site still uses its own `favicon.svg` at the repo root; switching to these is a separate change.

## linkedin/

| File | Size | Use |
| --- | --- | --- |
| `company-logo-400.png` | 400x400 | Company page logo |
| `company-cover-1128x191.png` | 1128x191 | Company page cover. Text sits on the right, clear of the logo overlap |
| `founder-banner-1584x396.png` | 1584x396 | Background banner for Sphamandla's personal profile. Text on the right, clear of the profile photo |
| `founder-profile-photo-800.png` | 800x800 | Profile photo, cropped from the uploaded picture |
| `posts/post-01` to `post-09` | 1200x1200 | Single-image posts: the hero line, three moments, founding client rate, what an Audit finds, industries, agencies, founder, human judgment and data, finding R-03 |
| `carousel/when-ai-goes-wrong-1..5.png` and `when-ai-goes-wrong-carousel.pdf` | 1080x1350 | A five-slide document post. Upload the PDF to LinkedIn as a document; the PNGs are the same slides |

The founding client rate post shows prices but not the places-remaining count, so it doesn't go out of date when a place is taken.

## marketing/

| File | Size | Use |
| --- | --- | --- |
| `og/og-*.png` | 1200x630 | Link preview images, one per site page (home, services, Audit, Blueprint, agencies, how we work, about, contact, case studies). The site currently uses one image for every page (`assets/og-image.png`); wiring these in is a separate change |
| `email-signature-1200x300.png` | 1200x300 | Email signature banner. Insert it at 600x150 so it stays sharp |
| `business-card-front/back-90x50mm.png` | 1063x591 | 90x50mm at 300dpi. Ask the printer whether they need bleed added |
| `one-pagers/*-A4.png` and `.pdf` | A4 (2480x3508) | Audit, Blueprint and agency partnership sheets. The PDFs keep the text as vectors, so use them for print and email |
| `slide-title`, `slide-section`, `slide-content-light` | 1920x1080 | Presentation backgrounds for title, section and content slides |
| `video-call-background-1920x1080.png` | 1920x1080 | Zoom, Teams or Meet background |

## branding/

`neuraux-brand-guidelines.pdf` and `brand-guidelines-1..6.png` (1920x1080): cover, logo, colour, spotlight gradients, typography, imagery and voice.

## photo/

`founder-sphamandla-xaba-800.png`: a square crop of the founder's own upload, used in the founder post, email signature and LinkedIn profile.

## Rebuilding

```bash
python3 brand-assets/tools/build_logos.py
```

```bash
node brand-assets/tools/render.js
```

`build_logos.py` downloads Satoshi from Fontshare into `~/.cache/neuraux-fonts` (outside the repo; the font files aren't committed) and needs `fonttools`, `brotli` and `uharfbuzz`. `render.js` needs Playwright with Chromium. Pass part of a file name to render only matching files, for example `node brand-assets/tools/render.js og-`. Change copy or prices in `render.js`, then rebuild.

Things that will need updating when they change: prices and the founding client rate (posts, one-pagers), the email address, and the founder photo.
