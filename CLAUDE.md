# NeuraUX website: project context for Claude Code

Read this file in full before changing anything in this repo. It is the source of truth for who NeuraUX is, what it sells, how the site should look and sound, and what must never be invented.

Last updated: 22 December 2026 (launch prep: booking link and Web3Forms contact form, founding client rate for the first 3 clients, no VAT wording, four industries, founder photo). Earlier: 17 December 2026 (living layer from the owner's inspiration boards: dot-matrix scenery, light/dark theme switch, auto-playing click-throughs, warm glows on industry cards, framed canvas and pill nav). Earlier: 14 October 2026 (pre-launch pricing at 50% off; For Agencies back in the menus with partner pricing; Privacy Policy and Data protection pages; smaller unified page titles; spotlight cards on the card type scale).

---

## 1. The business in one paragraph

NeuraUX is an AI UX and conversation design consultancy based in Gauteng, South Africa. It audits and designs AI assistants (chatbots, virtual assistants, AI features) for banks, insurers, fintechs and other regulated businesses, so they answer clearly and fail gracefully, designed with POPIA and FSCA conduct expectations in mind. It does not build AI. It designs how AI behaves, and works alongside the client's developers or a build agency. It also works white-label for AI automation agencies that build bots but have no conversation designer.

- **Founder:** Sphamandla Xaba, Founder & AI UX Lead (public name subject to final identity/name verification). NeuraUX is currently a founder-led consultancy. The founder photo (`assets/img/founder-sphamandla-xaba.webp`, 320px square, from the founder's own upload) replaces the old "SX" monogram in the same 64px circle (`img.monogram--photo`) on the homepage trust band, About and How We Work. No biography is published until the founder supplies one; don't write one.
- **Email:** hello@neuraux.co.za
- **Domain:** www.neuraux.co.za is the intended domain. Until a `CNAME` file exists, canonical, Open Graph and sitemap URLs use https://sphamandla-designer.github.io/neuraux/ (switch them back when the domain goes live)
- **Location line:** Johannesburg, Gauteng, South Africa. Works with clients across South Africa, remotely.
- **Stage:** launching Q4 2026. No paying clients, client case studies or testimonials yet. One self-initiated project (Home FIX, a fictional company) is published as a case study. The case study shows a "Self-initiated concept" badge and a one-line disclosure (designed to live-engagement standard, a fictional company, not a deployed production system), and the cards carry the same status tag. Never describe Home FIX as a client or imply NeuraUX was paid for it. Its timeline: the first before photo is rejected at 09:33 and the retake accepted at 09:35 (the serial label request follows at 09:37 in the first version). `projects/home-fix/original/` stays byte-identical to the uploaded file and still shows 09:34; don't edit it.

## 2. Positioning

**Positioning statement:** For South African banks, insurers, fintechs and other regulated businesses whose AI assistants users don't fully trust, NeuraUX is the specialist AI experience consultancy that diagnoses and designs how their AI behaves, with compliance designed in from the first flow. Unlike agencies that build bots or generalist UX studios, NeuraUX focuses only on the experience layer of AI in regulated, high-stakes conversations.

**Tagline:** AI experiences people actually trust.

**Core belief:** trust is won or lost in the moments AI goes wrong: when it doesn't understand, doesn't know, or shouldn't answer. NeuraUX designs for those moments.

**Industries we design for** (use these four names, in this order, wherever the site lists industries; real estate, education and law firms are no longer listed). Intro line: "We design AI conversations for sectors where a wrong answer costs money, trust or compliance."

1. **Banking & Financial Services:** account and card queries, loan and credit applications, fraud and disputes. Worries: advice boundaries (FAIS), credit conversations (NCA), identity checks before account details.
2. **Insurance:** claims notification and status, policy and cover questions, evidence collection. Worries: promising cover the policy doesn't give, evidence that's right first time, handoff to a claims consultant. The Home FIX case study sits here.
3. **Fintech & Payments:** onboarding and verification, failed and pending payments, refunds and disputes. Worries: FICA and KYC steps, POPIA and consent, trust at moments involving money.
4. **AI & Automation Agencies:** the partner audience below.

Audience groups behind those industries:

1. **Regulated businesses** (banking, insurance, fintech): biggest worries are advice boundaries, POPIA and consent, and trust at moments involving money or personal information.
2. **AI automation agencies and software studios (partners):** they build AI products for clients but lack conversation design skills. NeuraUX works for them under their brand.

**Buyers to write for:** heads of digital, innovation or client experience; operations and claims leads at insurers; product owners at banks and fintechs; agency founders. They are cautious, time-poor, and allergic to AI hype.

## 3. How NeuraUX differs from South African alternatives

Use this to shape copy and decisions. **Do not name competitors on the website, and do not make comparative claims like "the only" or "the first",** since none of these have been verified.

| Alternative a buyer might use | What they typically do | Where NeuraUX is different |
| --- | --- | --- |
| Generalist digital and UX agencies | Websites, apps and UI design; AI is a side offering | Specialises only in AI experiences and conversation design, including edge cases, failure and handoff |
| Large consultancies | Broad AI transformation programmes; long, expensive engagements | Fixed-scope, fixed-price work in weeks, starting at R18,500, accessible to mid-sized firms |
| Chatbot platform vendors | Sell and configure their own platform; design is secondary | Platform-neutral. Recommends what's right for the client, with no platform to sell |
| AI automation agencies | Build bots and workflows quickly; weak on UX and tone | Designs the experience layer, and partners with these agencies rather than competing |
| Freelance designers | Variable; rarely regulated-industry experience | A defined method (six-dimension scorecard), compliance-aware design, and documented deliverables |

**The four real differentiators (safe to use on the site):**

1. **Regulated-industry focus:** advice boundaries, disclosure and POPIA designed in, not bolted on.
2. **Product design first:** AI designed as part of the whole experience, not a chat window bolted on.
3. **Fixed scope, fixed price:** published prices, defined deliverables, short timelines.
4. **Transparent about AI:** NeuraUX says exactly how it uses AI, and every deliverable is human-reviewed.

## 4. Services: what's on sale now

Only these three services appear on the site. All prices are in ZAR. The site doesn't mention VAT anywhere (removed at the owner's request, December 2026); don't add it back.

**Founding client rate (live on the site):** the Audit and every Blueprint tier are 50% off for the first 3 clients, in exchange for a case study or testimonial: Audit R9,250 (standard R18,500); Blueprint Core R22,500, Extended R27,500, Full R32,500 (standard R45,000, R55,000, R65,000). Show the label "Founding client rate: 50% off for our first 3 clients, in exchange for a case study or testimonial." and the standard price struck through wherever a price appears, with "Founding places remaining: 3 of 3." under the pricing (homepage, Services, Audit, Blueprint). The number of places is set once, in `SETTINGS.FOUNDING_PLACES_LEFT` at the top of `js/site.js` (the HTML holds 3 as the no-JS fallback; change both when a place is taken). Keep structured data on the discounted price. No end date has been set; don't invent one. Agency rates are not discounted.

### AI Experience Audit (entry service)

- **Price:** R18,500 fixed, 50% on signing and 50% on delivery. **Duration:** 2 weeks. **Scope:** one AI experience, one channel.
- **Reviews:** up to 200 anonymised conversations; up to 15 core tasks walked through end to end; trust and transparency (AI disclosure, confidence, sources, human handoff); failures and recovery; tone and brand voice; compliance-sensitive moments (advice boundaries, POPIA, disclaimers).
- **Deliverables:** a report with findings ranked by severity, each with evidence and a fix; a scorecard across six dimensions; a prioritised fix list separating quick wins from structural changes; a recorded readout.
- **Out of scope:** redesign, user testing with real participants, technical fixes, prompt engineering.

### Conversation Design Blueprint

- **Price:** Core (1 use case, 4 weeks) R45,000; Extended (2 use cases, 5 weeks) R55,000; Full (3 use cases, 6 weeks) R65,000. Payment 40/30/30.
- **Designs:** assistant persona and voice; conversation architecture and detailed flows, including edge cases; trust patterns (disclosure, uncertainty, sources, advice boundaries, POPIA consent); human handoff; 15–25 sample dialogues per use case; a developer handover pack.
- **Includes:** internal walkthrough testing with 3–5 staff, one revision round, a 90-minute handover, and 2 weeks of email support.
- **Out of scope:** building or integrating the assistant, model selection, final production prompts.
- **Audit credit:** the Audit fee is credited in full toward a Blueprint signed within 30 days of the readout.

### White-label partnership for agencies

- **Day rate:** R7,500 (2-day minimum). Fixed project quotes based on the day rate. Retained capacity: 4 days per month for R28,000.
- **Published on the site:** R7,500 per day (two-day minimum) and R15,000 for the two-day review on the agencies page and the Services partnership card. Retained capacity (R28,000) is not published; it's shared on the partner call.
- **Terms:** NeuraUX works under the agency's brand, never contacts the agency's clients directly, and doesn't poach clients or staff. Work may be described anonymously in NeuraUX's portfolio unless the agency objects.

### The six Audit dimensions (used on the homepage)

Clarity, Trust, Recovery, Efficiency, Tone, Compliance safety. Each is scored 1–5, for a total out of 30.

### Not on the site yet (do not add)

Workflow UX (R65k–120k) and monthly Advisory (R14,500) exist internally but are deliberately hidden until NeuraUX has delivered case studies. Do not add them, and do not add "coming soon" sections.

## 5. Site map

| Page | File | Status |
| --- | --- | --- |
| Home | `index.html` | Built |
| Services | `services.html` | Built |
| For Agencies | `agencies.html` | Built. Who it's for, what we do, partner pricing (two-day review R15,000, day rate R7,500, fixed quotes, monthly capacity priced on the call), an illustrative pre-handover review mockup, the spec mockup, steps, commitments and FAQ. In the header nav after Services |
| How We Work | `how-we-work.html` | Built (founder name, title and photo; no biography yet) |
| Contact | `contact.html` | Built. The form posts to Web3Forms by `fetch` (access key in the hidden `access_key` input, still the placeholder `WEB3FORMS_KEY` until the owner supplies it), with a honeypot, inline success and error states and a mailto fallback. Until the key is set the form says it isn't connected and points to email |
| Privacy Policy | `privacy.html` | Built: full POPIA-structured policy using only verified facts (Web3Forms for the contact form, mailto for the Audit and Blueprint forms, Cal.com for bookings, no cookies or analytics, GitHub Pages, Google Fonts and Fontshare, POPIA rights, Information Regulator). Still `noindex` until the founder, ideally with legal input, reviews the retention and Information Officer wording |
| Data protection | `data-protection.html` | Built: the engagement data commitments (business-tier AI tools, anonymised transcripts, 90-day deletion, test access only, NDAs and AI-free work on request), the kickoff-to-deletion steps and how AI fits in. Linked from the footer's Legal & Policy column and How We Work |
| AI Experience Audit | `ai-experience-audit.html` | Built. Diagnostic service page with qualification form |
| Conversation Design Blueprint | `ai-experience-blueprint.html` | Built. Architectural service page with qualification form (URL kept as requested; the service name stays "Conversation Design Blueprint") |
| About | `about.html` | Built. Why NeuraUX exists, scope, differentiators, who we work with, founder (name, title and photo; bio and LinkedIn still to come), location |
| Case Studies | `case-studies/index.html` | Built. Lists case studies as cards; for now Home FIX. The same card appears on the homepage. Built from `case-studies/src/index.main.html` by `case-studies/tools/build_index.py` (header and footer copied from `about.html`). In the main nav after How We Work, and in the footer's Company column |
| Home FIX case study | `case-studies/home-fix/index.html` | Built. Built from `src/main.html` by `tools/build.py` (header and footer copied from `about.html`); screenshots from `tools/screenshots.mjs`. The prototype and its docs live in `projects/home-fix/`. Breadcrumb: Home, Case studies, Home FIX. Every content section is left-aligned with one spacing scale (an exception to the alternating alignment, at the founder's request) |

Shared styles live in `css/site.css` (all tokens at the top) and behaviour in `js/site.js`. Every page links both.

**Footer:** the same on every page: brand, then Services, Company, Legal & Policy and Contact columns, then the AI-use statement and copyright line. There is no Socials column until a real LinkedIn URL is supplied. Change it on all pages at once. The case-study pages and `404.html` copy the header and footer from `about.html` at build time, so after changing either, rerun `case-studies/tools/build_index.py`, `case-studies/home-fix/tools/build.py` and `tools/build_404.py`.

**Header nav:** Services, For Agencies, How We Work, Case Studies, About, Contact, plus the "Book a free call" pill (the mobile menu matches).

**404 page:** `404.html`, built by `tools/build_404.py`. GitHub Pages serves it for any missing path; `<base href="/neuraux/">` keeps links working from any depth and resets to `/` off github.io. When the custom domain goes live, change the base to `/` in the script and rebuild.

**Homepage order:** hero (H1: "Trust is won or lost when AI goes wrong."); the problem (opens with "AI assistants can work. The experience can still fail.", then three failure modes as a segmented-control tab switcher, the same pattern as the Audit page's demo); case studies (`#case-studies`, light mist section, the Home FIX card as a magenta spotlight with links to its sections, linking to `case-studies/`); what an Audit finds (`#sample-audit`, one scorecard plus finding R-03); services and pricing cards (`#services`, silver; each card has a booking button and a learn-more button); industries we design for (`#industries`, four cards, two by two on desktop); why NeuraUX (`#about`, light mist section, the four differentiators, linking to `about.html`); trust band (dark: founder, how we use AI, data handling); agency strip; final call to action. Light and dark sections alternate; never two light sections in a row. Full tiers, deliverables, payment terms and sample finding C-02 live on `services.html`. The experience journey, method, AI pipeline and working-notes mockup live on `how-we-work.html`.

**Call-to-action labels:** use only "Book a free 30-min call", "Book an Audit", "Discuss a Blueprint", and "Book a partner call" (agencies page only). The header button reads "Book a free call".

**Placeholders:** never render placeholder text. Mark missing content with `<!-- TODO: ... -->` and keep the element `hidden` until it is filled.

**Wording:** say "reviewed and signed off by the lead designer", not "senior designer". NeuraUX is founder-led. On compliance, use only "POPIA-aware" and "designed with POPIA and FSCA conduct expectations in mind". Never say "POPIA compliant", "in line with POPIA", "POPIA-aligned", "compliant", "certified" or that a design will withstand regulatory scrutiny.

**Service detail pages:** both pages are generated once from content files, but the committed HTML is the source now; edit it directly. They share the comparison table and the qualification-form pattern (forms compose an email, nothing is sent silently). Do not promise prototypes or a separate validation service: the Blueprint's real testing step is walkthrough testing with 3 to 5 staff.

**Event hooks:** `data-track`, `data-track-view` and `data-track-open` attributes fire named events (for example `audit_cta_click`, `blueprint_pricing_view`) through `track()` in `js/site.js`. No analytics platform is loaded. Events go to `window.dataLayer` only if an approved tool later creates it, which needs the Privacy Policy to cover it first.

## 6. Brand and visual design rules

**Direction:** a dark-canvas system. A near-black canvas, poster-scale display headlines, white and charcoal pill buttons, and depth shown by surface lift rather than borders. NeuraUX keeps its silver and mist light sections and rim-light imagery on top of that. Never use the earlier cyan brand or Syne/DM Sans/Space Mono.

**Accent:** sky blue `#0099FF` (`--accent`) is the only chromatic accent. Use it for links, focus rings and selected states only; never as a fill or a button colour. On silver and mist sections it darkens to `#0057A8` so links keep their contrast.

**Gradient spotlight cards** (`.spot` plus `.spot--violet`, `--magenta`, `--orange` or `--coral`): large tiles with 30px corners, and the brand's one splash of colour. At the owner's request all twelve spotlight cards keep their gradients (magenta, violet, orange or coral), including the homepage Home FIX card and the About founder card. Don't add new ones without asking. They share the card system: 20px corners, card padding, titles at the card-title size (`.spot__h` = `--fs-h3`, 32px) and subtitles at the lead size (`.spot__sub`, 18px). They are cards inside the layout, never full-section backgrounds. Text on them is white and sits on the deep part of the gradient; buttons inside use the translucent `.btn--glass`.

**Colour tokens** (defined as CSS variables at the top of `css/site.css`; reuse them, don't add colours. Light sections redefine them locally):

| Token | Hex | Use |
| --- | --- | --- |
| `--black` | #0A0A0A | Canvas: page background, footer |
| `--charcoal` | #141414 | Surface 1: cards, secondary pills, inputs, mockups |
| `--surface-2` | #1F1F1F | Surface 2: featured card, pricing box, selected tab |
| `--line` / `--line-soft` | #262626 / #1A1A1A | Hairlines; the soft one for FAQ rows and footer rules |
| `--white` | #FFFFFF | Ink: headlines, emphasised text, primary pills |
| `--grey-300` / `--grey-500` | #999999 | Ink-muted: all secondary text. Hierarchy is binary, ink or muted |
| `--silver` | #C7CBD1 | Prices |
| `--accent` | #0099FF | Links, focus, selection only |

**Type:** Satoshi for display (Fontshare CDN, weights 400/500/700) and Inter Variable for body (Google Fonts), with Inter's character variants `cv01`, `cv05`, `cv09`, `cv11`, `ss03`, `ss07` and `dlig` switched on. Display is weight 500 at roughly −5% tracking: every page title (h1) uses `--fs-hero` (max 76px), section and closing headings 62px, card titles 32px. Don't set heading sizes inline; use the tokens. Keep that percentage when sizes shrink on mobile. Body is 16px at 1.5 line height; leads 18px at 1.45; spotlight subtitles 1.4. Small-text paragraphs (list rows, form notes, case-study blocks) are capped at 70ch. **Floors (tokens in `css/site.css`):** body copy 16px (`--fs-body`); supporting text, labels, captions, breadcrumbs, table headers, footer and nav 14px (`--fs-meta`, `--fs-sup`); form fields 16px (`--fs-input`, stops iOS zoom); labels inside illustrative mockups and diagrams 12px (`--fs-mk`). Nothing goes below these. Satoshi is loaded from Fontshare rather than self-hosted; check the Fontshare licence before committing the font files to this public repo.

**Layout:** a wide canvas: max width 1440px (`--max`; dense content 1320px) with side padding `clamp(16px, 4vw, 64px)`, a 5px-based spacing rhythm, and sections about 96px apart. **Section alignment alternates:** every `<section>` in `<main>` carries `al-left`, `al-center` or `al-right`, and consecutive sections should vary. `al-center` centres the heading, lead and actions and stacks two-column intros; `al-right` right-aligns the heading block and flips two-column layouts (desktop only, from 900px; below that it falls back to left). Content inside cards, mockups, forms and lists stays left-aligned for readability. Every button is a pill: solid white for the primary action, a charcoal pill (`.btn--line`) for secondary actions, never a bordered ghost button. Radii: 4px chips, 6px tags, 10px inputs, 20px cards and mockups, 30px spotlight cards. The nav bar is 56px high, with links centred and the primary pill on the right.

**Living layer (December 2026, at the owner's request, from the inspiration boards on the `claude/neuraux-homepage-design-6tt18r` branch):** the last block of `css/site.css` and of `js/site.js`. It changes no wording.

- **Theme switch:** a sun/moon button injected by `js/site.js` into every header (before the call pill; beside Menu on mobile). Dark is the default; the choice is saved in `localStorage` as `nx-theme` and applied before paint by the inline script in each page's `<head>` (the build scripts copy it from `about.html`). The light theme is `html[data-theme="light"]`, which redefines the tokens (canvas #F2F2EF, ink #0B0B0C, accent #0057A8). Interface mockups (`.mk`) and spotlight cards stay as they are in both themes; scenery images are inverted into ink on paper.
- **Dot-matrix scenery:** every rim-light image (the hero eclipse and each `.scene`) is redrawn on a canvas as square pixels sized by the image's brightness, with a slow wave, a light sweeping across and a faint twinkle. The original image stays underneath. Without JS or with reduced motion, only the original image shows.
- **Framed canvas:** hairline rails at the content edges (900px and up), with small crosses on seams between dark sections. Header links sit in one pill group.
- **Warmth:** the six industry cards each carry a soft corner glow in one of the spotlight hues (violet, magenta, orange, coral), one card brightening at a time. Spotlight gradients drift slowly with a soft orbiting light. These are the only colour outside the spotlight cards; don't add more.
- **Auto-playing click-throughs:** tabs (`[data-tabs]`) and explorers (`[data-explorer]`) advance by themselves, with a progress line on the selected tab, only while on screen. They pause on hover or focus, and stop for good once the visitor clicks. Panels share one height so nothing below jumps. Mockups get a passing scan line and one row in focus at a time; the score bars fill and the total counts up; checklists tick themselves off; process steps, list rows, the journey and the matrix cycle a highlight. The Home FIX card plays through prototype screens listed in its `data-screens` attribute (decorative copies; the first image keeps the alt text).
- Everything pauses off screen and in background tabs, and is off under `prefers-reduced-motion`.

**Light sections:** silver (`.theme-silver`, with the brushed-silver image) and mist (`.theme-mist`, a plain light grey) sections alternate with the dark ones. These classes redefine the colour tokens, so components adapt by themselves; interface mockups (`.mk`) stay dark on light sections. Use at most one or two light sections per page, never two in a row.

**Imagery:** rim-lit, monochrome space imagery, starting from the founder-supplied eclipse (`assets/img/hero-eclipse-*.webp`, homepage hero). Companion backgrounds in the same style live in `assets/img/bg-*.webp`: eclipse, crescent, horizon, orbit and silver. Apply them with `.scene .scene--{name}` on a full-width section. Use the horizon for closing calls to action, and keep a dark veil behind any text that sits on an image.

**Avoid (these make the site look AI-generated):**

- Colouring or bolding a single word in a headline
- ALL-CAPS eyebrow labels above headings
- Numbered markers (01, 02) on anything that isn't a real sequence (the process steps are the only numbered list)
- "Word — fragment" labels and strings joined with middle dots
- Glassmorphism, or gradients and glows outside the rim-light imagery, the spotlight cards and the industry-card corner glows
- Monospace fonts, emoji, arrows appended to buttons
- Gimmicky motion. The motion system is: the hero image's dawn and slow light "breathe", headings that rise out of a mask, content that rises in as it scrolls into view (applied by `js/site.js` to anything below the fold), scenery that drifts slower than the page, a light that follows the pointer on cards, a sheen across primary buttons, and the living layer described above (dot-matrix scenery, drifting spotlights, auto-playing click-throughs and live mockups). All of it is disabled under `prefers-reduced-motion`
- Stock photos of robots, brains, circuits or handshakes
- Fake chat UIs, invented dashboards or fake metrics

**Brand assets:** `brand-assets/` holds the logo (outlined SVGs and PNGs), icons, LinkedIn files (cover, banner, profile photo, nine posts, a five-slide carousel), marketing files (per-page link previews, email signature, business card, A4 one-pagers, slide and video-call backgrounds) and the brand guidelines, all as PNGs (SVGs only for the logo). They're built by `brand-assets/tools/build_logos.py` and `brand-assets/tools/render.js` from the site's tokens and copy; see `brand-assets/README.md`. When prices, the founding rate, the email address or the founder photo change, edit `render.js` and rebuild.

**Photography:** a real founder photo goes on How We Work. A sample Audit excerpt can be added once it exists. No stock photos.

## 7. Voice and copy rules

- Plain, direct and calm. Serious, never hype. Write for a cautious financial-services buyer.
- Short sentences, active voice, sentence case. Specific nouns over adjectives.
- Say what things do. Buttons say exactly what happens ("Book an Audit", "Email us to book an Audit").
- Use "AI assistant" or "AI experience", not "bot", in client-facing copy (agencies can see "bot").
- South African English spelling (organisation, prioritise) and rand formatting (R18,500).
- Don't mention VAT near prices or anywhere else.

**Never invent:** client names, logos, testimonials, case studies, statistics, team members, years in business, awards or certifications. If something is missing, leave an HTML `<!-- TODO: ... -->` comment with the element hidden (no visible placeholder text), and list it in section 10.

**Words to avoid:** revolutionary, cutting-edge, unlock, leverage, seamless, game-changer, supercharge, "harness the power of AI".

## 8. Copy for the pages still to build

### Services page

- **Intro heading:** Diagnose first. Then design it right.
- **Intro:** Most clients start with an Audit to find out what's really happening, then move to a Blueprint to fix it properly. You can also start with a Blueprint if you're building something new.
- **Audit tagline:** Know exactly what's failing your users, and what to fix first.
- **Blueprint tagline:** A build-ready design for an AI assistant your team can implement directly.
- **Body:** use the scope, deliverables and pricing table from section 4.
- **FAQ:**
  - *Do you build the assistant?* No. We design it, and your team or agency builds it. We can recommend build partners.
  - *Which platforms do you work with?* Our designs are platform-agnostic and work with any LLM or chatbot platform.
  - *Do you need access to our systems?* Only test access to the AI experience, and anonymised transcripts for Audits.
  - *Are prices fixed?* Yes. Scope and price are agreed in writing before we start.

### For Agencies page

- **Headline:** You build the AI. We make it feel right.
- **Subhead:** NeuraUX is the conversation design team your agency doesn't have to hire. We work white-label, under your brand, inside your projects.
- **Problem heading:** Working bots still lose clients.
- **Problem body:** Your team can build a technically solid assistant. Then the client tests it and finds it robotic, confusing, or awkward when things go wrong. Adoption stalls and renewals get harder. A full-time conversation designer rarely makes sense at agency volume.
- **What we do:** conversation flows and edge cases; persona and voice; pre-handover reviews; handoff and recovery design; developer-ready specs and sample dialogues; joining client workshops as part of your team.
- **How it works (numbered):** 1. Partner call. 2. NDA and terms. 3. First project: a 2-day review of a bot you're about to hand over. 4. Ongoing: book days as needed, or reserve monthly capacity.
- **Commitments:** your brand and your client relationship; no poaching of clients or staff; confidential by default, with POPIA-aware data handling.
- **Call to action:** Bring a current project to the call. In 30 minutes, we'll show you where conversation design would change the outcome. [Book a partner call]
- Prices: R7,500 per day (two-day minimum) and R15,000 for the two-day review. Retained capacity is not published.

### How We Work page

- **Heading:** Clear scope. Human judgment. Careful with your data.
- **Process (numbered):** 1. Discovery call (30 minutes, free). 2. Proposal: a written scope, timeline and fixed price, usually within 2 working days. 3. Kickoff: access, data handling, and one point of contact. 4. The work: regular check-ins, plus a midpoint review on Blueprints. 5. Readout and handover, with the recording yours to keep. 6. Support: two weeks of email support after every Blueprint.
- **Principles:** Design for the moment things go wrong. Be honest about what AI can't do. Treat compliance as a design material. Use evidence over opinion.
- **How we use AI:** We use AI tools to speed up analysis and drafting, such as sorting transcripts, spotting patterns, and generating first drafts. AI does not make design decisions or sign off on work. Every deliverable is reviewed and signed off by the lead designer, and NeuraUX is fully accountable for everything we deliver. If your policies restrict AI use, tell us at kickoff and we'll agree in writing which parts of the work stay AI-free.
- **Data protection:** business-tier AI tools only, never used to train models on client data; anonymised transcripts only, with no unredacted personal information; project files deleted 90 days after close; POPIA-aware handling of personal information; NDAs signed on request.
- **About:** founder name, title and photo are live; the paragraph waits for the founder (see section 10).

### Contact page

- **Heading:** Let's look at your AI experience.
- **Body:** Book a free 30-minute call, or send us a note. We reply within one working day.
- **Fields:** Name, Work email, Company, "I'm interested in" (AI Experience Audit / Conversation Design Blueprint / Agency partnership / Not sure yet), and "What are you running or planning?" (optional).
- **Privacy note under the form:** We use your details only to respond to your enquiry. See our Privacy Policy.

## 9. Technical rules

- Plain static HTML and CSS, with no framework and no build step, so GitHub Pages serves it directly. Vanilla JavaScript only if truly needed.
- Each page is self-contained. Copy the shared `:root` tokens and base styles; if repetition becomes painful, move them into a shared `styles.css`.
- **Forms:** GitHub Pages has no backend. The contact form posts to Web3Forms (https://api.web3forms.com/submit); the Audit and Blueprint qualification forms still compose a `mailto:` email. Don't add a form that silently goes nowhere.
- **Booking:** Cal.com (`https://cal.com/neuraux/30min`, `SETTINGS.BOOKING_URL` in `js/site.js`). Every "Book a free call", "Book a free 30-min call" and "Book a partner call" link carries that URL as its `href` with `target="_blank" rel="noopener"`, plus `data-book`, `data-cal-link="neuraux/30min"`, `data-cal-namespace="30min"` and `data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true","theme":"dark"}'`. `js/site.js` holds Cal.com's official element-click snippet (UI: dark theme, month view) and runs it only on the first hover, focus or touch of a booking link; a click then opens the pop-up instead of the new tab (modified clicks and a failed script fall back to the link). Add the same attributes to any new booking link. Never point a Book button at `mailto:`.
- **Custom domain:** add a `CNAME` file containing `www.neuraux.co.za` once DNS is pointed at GitHub Pages.
- **Accessibility:** semantic HTML, one `h1` per page, a skip link, visible `:focus-visible` outlines, colour contrast of at least 4.5:1 for body text, touch targets of at least 44px, `prefers-reduced-motion` respected, and a working layout down to 360px wide.
- **SEO:** a unique `<title>` and meta description per page (below), Open Graph tags, `lang="en-ZA"`. Add `sitemap.xml` and `robots.txt` when all pages exist.
- **Performance:** no heavy libraries, compressed images with width and height set, fonts loaded with `display=swap`.
- **No tracking or analytics** until the Privacy Policy covers them.

| Page | Title tag | Meta description |
| --- | --- | --- |
| Home | NeuraUX \| AI UX & Conversation Design in Johannesburg, South Africa | NeuraUX designs and audits AI assistants for South African banks, insurers, fintechs and other regulated businesses. Conversation design and UX, designed with POPIA and FSCA conduct expectations in mind. |
| Services | AI Experience Audit & Conversation Design \| NeuraUX | Fixed-price AI experience audits from R18,500 and build-ready conversation design blueprints for South African banks, insurers, fintechs and other regulated businesses. |
| For Agencies | White-label Conversation Design for AI Agencies \| NeuraUX | Your on-demand conversation design team, working under your brand inside your AI projects. For AI automation agencies and software studios in South Africa. |
| How We Work | How We Work \| AI UX Consultancy Johannesburg \| NeuraUX | Our process, how we use AI, and how we handle your data with POPIA-aware practices. |
| Contact | Contact NeuraUX \| AI UX & Conversation Design South Africa | Book a free 30-minute call about your AI assistant or chatbot. |
| About | About NeuraUX \| AI UX Consultancy in Johannesburg | NeuraUX is a founder-led AI UX and conversation design consultancy in Johannesburg, Gauteng, designing AI assistants for South African banks, insurers, fintechs and other regulated businesses. |

## 10. Open items: placeholders to fill, never invent

- [ ] Registered company name and registration number (footer)
- [ ] Founder biography (How We Work, About, homepage trust band). Photo done (22 December 2026). Name and title are published, subject to identity/name verification
- [ ] Information Officer (POPIA) name: don't publish until confirmed
- [x] Calendar booking link: Cal.com pop-up, `https://cal.com/neuraux/30min` (22 December 2026)
- [ ] Web3Forms access key: replace `WEB3FORMS_KEY` in `contact.html`, then send a real test enquiry
- [ ] Privacy Policy text, to be reviewed by the founder, ideally with legal input
- [ ] Sample Audit report (PDF) to link from the Services page once it exists
- [x] Pilot pricing decision: settled as the founding client rate (50% off for the first 3 clients, in exchange for a case study or testimonial)
- [ ] LinkedIn URL: when supplied, add it to the About founder block and restore a Socials column in the footer
- [ ] Domain readiness for neuraux.co.za and whether hello@neuraux.co.za receives mail: not yet verified, don't claim either
- [ ] Unrelated files still published from the repo root (CMAXX images, email signature, `NeuraUX Homepage v3.html`, `claude skills`): awaiting the owner's backup confirmation before they're moved out

## 11. How to work in this repo

- Change only what you're asked. Keep copy exactly as written in this file unless asked to edit it.
- Before adding any section, check it against the "Avoid" list in section 6.
- When unsure about a fact, ask. Don't fill the gap.
- Keep this file updated when services, prices or the brand change.
- **UI UX Pro Max skill** is installed at `.claude/skills/ui-ux-pro-max` (MIT). Use it for UI reviews: `python3 .claude/skills/ui-ux-pro-max/scripts/search.py "<query>" --domain ux`. Its palette and font suggestions never override this file (brand stays Satoshi, Inter and #0099FF); apply its accessibility, interaction, layout and form rules. Applied so far: body line height 1.5, 70ch line length on small text, 32px (44px on touch) hit areas for standalone links, pointer cursor on selects, `touch-action: manipulation`, an underline on the current nav item, visible "(required)" markers and validation on blur in all three forms.
