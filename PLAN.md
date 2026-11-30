# Art Studio website: build plan (StaffArc client)

Client: Shashwathi N C, art educator. Online 1:1 art classes for kids, teens and adults.
Source material: `client-chat/` (WhatsApp export, 30 Nov 2026). It holds 7 handwritten copy pages (WA0000/0013–0019) and 4 artworks (WA0009–0012).
Status: plan only, no code yet. Updated 2026-11-30: multi-page site, latest stack, reference-site fonts and colours.

## 1. What the client gave us

**Copy, in page order (handwritten pages 1–7):**
1. Hero: "Welcome to a world of creativity!" / "Online art classes for kids, teens & adults", with a CTA to book a free trial class.
2. About the teacher: "Hello and welcome!" plus 5 short paragraphs. Closing line: "Every student is unique. Every artwork is special. Every creative journey matters."
3. Classes we offer: 4 age bands.
   - 5–7: drawing, colouring and painting (45 min)
   - 8–12: pencil shading, colour pencils, oil pastels and painting (60 min)
   - 13–17: perspective, shading, colour blending and personal style (60 min)
   - 18+: a relaxing creative space, beginner-friendly (60 min)
4. What you will learn: pencil shading, colour pencils, oil pastels and painting.
5. What's included: 1:1 live classes, individual attention, step-by-step demos, age-appropriate artworks, skill development and a supportive environment. A free trial is available.
6. Why parents & students love our classes: 5 points (individual attention, confidence, creative freedom, convenient scheduling, learn from home).
7. FAQ: 10 Q&As, ending with enrolment by WhatsApp or the form and payment by bank transfer or UPI.
8. Join / Contact: "Ready to begin your creative journey?" and "Join us and let creativity blossom!", plus a 5-line summary and a CTA.

**There is no layout mockup.** The "page design" images are the copy pages, so the layout is ours to design.

**Artworks (all watermarked "Shashwathi N C"):**
| File | Medium | Subject | Shape |
|---|---|---|---|
| WA0009 | Painting (watercolour) | Stained-glass style deer | landscape |
| WA0012 | Painting (watercolour) | Sunrise, river, flowers | portrait |
| WA0010 | Oil pastels | Autumn trees and road | landscape |
| WA0011 | Oil pastels | Cottage by the lake | landscape |

## 2. Copy corrections to send back

The client asked us to check the write-up. Proposed fixes:
- p2: "encouraging them to experiment, express with ideas" → "experiment, express their ideas".
- p3: delete the crossed-out stray "Learn draw" before the 8–12 text.
- p4: "explore and express their interest in learning art" → "explore their own ideas and express themselves freely".
- p5 FAQ 4: "45 minutes each sessions … 60 minutes each sessions" → "Students aged 5–7 have 45-minute sessions; students aged 8 and above have 60-minute sessions."
- p5 FAQ 5: "materials will be suggested according to the art works" → "…suggested for each artwork."
- p6 FAQ 10: "We accept all bank transfers and UPI payments." (use the clean, final version).
- Use one spelling throughout: British/Indian "colour", "personalised", "enrol".

## 3. Research takeaways

- Comparable Indian 1:1 art tutors (Casa de Art, Bloom & Grow, TalentGum, Affectart, and tutors on Preply/UrbanPro) all lead with three things: a free trial, a WhatsApp contact, and age groups. Our copy already covers all three, so the free trial should be the main CTA everywhere.
- Artist-site guidance says to let the artwork carry the colour, keep the UI quiet, group the gallery by medium, and keep navigation simple.
- Using our own domain matters (free-platform sites get blocked by schools), so this goes on a real domain.

## 4. Tech stack (latest, checked on npm 2026-11-30)

| Package | Version | Why |
|---|---|---|
| vite | 8.4 | build/dev (Rolldown) |
| react / react-dom | 19.3 | UI; native `<title>`/`<meta>` per page, so no helmet lib |
| react-router | 8.5 | multi-page routing, `viewTransition` on links |
| tailwindcss + @tailwindcss/vite | 4.3 | styling, `@theme` tokens in CSS (no config file) |
| motion | 14.14 | the one animation library (React-first, layout + scroll animations) |
| lenis | 1.3 | smooth scroll |
| typescript | 7.0 | types |

- No backend. The Book Free Trial form opens a prefilled `wa.me` message. ponytail: add Web3Forms when the client wants email too.
- Gallery lightbox uses Motion `layoutId` plus native `<dialog>`. The FAQ uses native `<details>`.
- Images are converted once to WebP at 800 and 1600 px, with lazy loading and explicit sizes.
- SEO: per-page `<title>`/description (React 19), JSON-LD on Home, `sitemap.xml`. Hosting is static on Vercel/Netlify/Hostinger, with an SPA rewrite rule so routes work on refresh.
- GSAP (now free) is skipped because Motion covers everything below. Add it only if a heavily pinned, choreographed scroll scene is wanted.

## 5. Design: from the reference sites

Fonts and colours were extracted from the live sites with the browser:

| Site | Headings | Body | Key colours |
|---|---|---|---|
| Affect Art (Indian kids art classes) | Amaranth | Inter / Outfit | pink `#F80051`, orange `#FFA300`, green `#009445`, indigo `#4617E7`, blush bg `#FFEBE6`, warm grey text `#756B5F` |
| TalentGum (Indian online art classes) | Josefin Sans | Avenir | navy `#1F3A6B`, light blue bg `#DAECFF`, green `#17B565`, purple `#A54FEF` |
| Art For Kids Hub (biggest kids drawing site) | Open Sans | Nunito | coral `#FF6B6B`, mint `#6BCB77`, butter `#FFF3C4`, navy `#2D3561` / `#1A1A2E` |
| NAEA (Awwwards nominee 2026, art educators) | Manrope | Epilogue | deep indigo `#100A40`, lime `#D9F203`, orange `#FF9D26`, teal `#0FB0A0`, sky `#7DCBEF` |

**Patterns:** all four use friendly rounded sans fonts, deep navy/indigo instead of pure black for text, a light warm or cool base, and 3–4 saturated accents, with green and coral/pink in every one. Her artwork uses the same family (coral sky, sunflower, teal, violet).

**Our palette: client's choice (30 Nov), "green shades & pleasant shades".** We keep the references' idea of dark-tinted text on a light base with soft tinted cards, but build all of it in greens. A calm green UI also lets her colourful paintings stand out. Contrast was checked, and every text pair passes WCAG AA:

| Token | Hex | Use | Contrast |
|---|---|---|---|
| forest (ink) | `#1E3A2F` | headings, text, dark sections, footer | 11.7:1 on paper |
| moss (body) | `#3F5A4D` | body / secondary text | 7.2:1 on paper |
| paper | `#F7FAF5` | page background (soft green-white) | — |
| primary | `#2F7D5B` | buttons, links, active nav (white text on it) | 5.0:1 |
| primary-dark | `#2A7352` | button hover | 5.7:1 |
| mint | `#DDF1E4` | 5–7 card, soft section bg | ink 10.5:1 |
| pistachio | `#E7F1CC` | 8–12 card | ink 10.5:1 |
| sage | `#CBE2D2` | 13–17 card | ink 9.0:1 |
| seafoam | `#D2ECE7` | 18+ card | ink 9.9:1 |
| leaf-light | `#A8D5BA` | text/accents on dark forest sections, brush strokes | 7.6:1 on forest |

No other accent colours: the paintings provide the colour. The brush-stroke underlines and paint-dot cursor use primary / leaf-light.

**No logo (client confirmed).** The header uses a typographic wordmark: the studio name in Bricolage Grotesque (forest) with a small hand-drawn leaf/brush-stroke SVG mark in primary green. It doubles as the favicon (the mark on a mint square) and the OG image (wordmark plus one painting).

**Fonts** (Google Fonts, 2 families + 1 accent):
- **Bricolage Grotesque** for headings: characterful, trending, and works for kids and adults. It replaces the generic Amaranth/Josefin.
- **Nunito** for body: the rounded sans used by Art For Kids Hub, easy for parents to read.
- **Caveat** as a sparing handwritten accent that echoes her handwritten notes.

## 6. Pages and animations

**Routes (6 pages)**, with a shared header, footer, floating WhatsApp button and a sticky mobile "Book free trial" bar:
| Route | Content (from her copy) |
|---|---|
| `/` Home | hero, short intro, 4 age cards, mediums marquee, featured artworks, why parents love us, CTA band |
| `/about` | "Hello and welcome!", full teacher story, photo, pull quote "Every student is unique…" |
| `/classes` | 4 age bands in detail (age, duration, mediums), What you'll learn, What's included, convenient scheduling |
| `/gallery` | filter by medium (Painting / Oil pastels / Pencil / Colour pencils), lightbox |
| `/faq` | 10 Q&As |
| `/contact` | "Ready to begin your creative journey?", Book Free Trial form → WhatsApp, summary checklist |
Also a 404 page. "Book trial for this age" on a class card opens `/contact?age=8-12` with the age preselected.

**Animations (2026 trends, all off under `prefers-reduced-motion`):**
1. **Page transitions:** native View Transitions API through React Router `viewTransition`. This is a paint-wipe/fade between pages with zero extra JS.
2. **Smooth scroll:** Lenis (the standard on award sites).
3. **Hero text reveal:** headline words rise in with a stagger, and a brush-stroke SVG underline draws itself (Motion `pathLength`).
4. **Parallax artwork collage:** the hero paintings drift at different speeds on scroll (Motion `useScroll`).
5. **Sticky horizontal scroll:** on Classes, the "What you'll learn" mediums slide sideways while the section is pinned, each paired with her artwork.
6. **Scroll reveals:** sections fade and lift in on enter (Motion `whileInView`, once).
7. **Gallery:** filters animate the layout (Motion `layout`), and opening a painting zooms it from its thumbnail (shared `layoutId`).
8. **Marquee band:** "Pencil shading · Colour pencils · Oil pastels · Painting" in pure CSS.
9. **Micro-interactions:** a magnetic "Book free trial" button, cards that tilt slightly like pinned paintings, and a paint-dot cursor trail on desktop only.

## 7. Need from client (blocking items in bold)

- **Studio / brand name** for the text wordmark (no logo needed; client confirmed). The group is only called "Art studio".
- ~~Colours~~: decided by the client: green and pleasant shades (section 5).
- **WhatsApp number** for enquiries, plus email and Instagram/YouTube if any.
- **Teacher photo**, plus any qualifications or years of teaching to add to About.
- More artwork: pencil shading and colour-pencil samples, **student work** (with parent consent), and higher-resolution originals if possible.
- Fees: show them on the site or keep them "on enquiry"?
- Testimonials from parents or students.
- Domain (bought already?) and where to host.
- City or base location, for the footer and local SEO.

## 8. Build steps (placeholders until the blocking client items arrive)

1. Scaffold Vite 8 + React 19 + TS + Tailwind 4 + React Router 8. Set up theme tokens, fonts, the layout shell (header, footer, WhatsApp button, mobile CTA bar) and Lenis. *(0.5 day)*
2. Put all copy into `src/content.ts`, so text edits never touch components. *(0.5 day)*
3. Build Home and About, with the hero animations. *(1 day)*
4. Build Classes (with the sticky horizontal scroll), FAQ and Contact (with the WhatsApp form and age preselect). *(1 day)*
5. Build Gallery (filters, lightbox) and route view transitions. *(0.5 day)*
6. Run the image pipeline, then per-page SEO, JSON-LD and OG image, a reduced-motion check and a Lighthouse pass (90+ mobile). *(0.5 day)*
7. Deploy a preview → client review → changes → connect the domain. *(0.5 day + review)*

Total: about 5 working days plus client review.

Sources: [Affect Art](https://affectart.in/kids), [Art For Kids Hub](https://www.artforkidshub.com/), [NAEA](https://www.arteducators.org/), [Awwwards NAEA](https://www.awwwards.com/sites/naea), [Web animation 2026](https://blog.codercops.com/blog/web-animation-gsap-framer-motion-css-2026), [Scroll-driven + View Transitions](https://mintec.co/blog/scroll-driven-view-transitions-css-2026/), [MotionKit trends 2026](https://motionkit.io/blog/web-animation-trends-2026), [Casa de Art](https://sites.google.com/view/casa-de-art/programs/online-traditional-art-class), [Bloom & Grow](https://tribe.best/p/bloomandgrowindia/online-art-courses), [TalentGum](https://talentgum.com/courses/hobbies/art-and-craft-online-classes), [Affectart](https://affectart.in/kids), [Squarespace: art portfolio](https://www.squarespace.com/blog/how-to-make-an-art-portfolio-website), [Webflow: artist web design](https://webflow.com/blog/artist-web-design), [WebsitePlanet: teacher sites](https://websiteplanet.com/blog/best-teacher-website-examples)
