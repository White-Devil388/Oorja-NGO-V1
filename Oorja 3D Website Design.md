# Oorja Health Care Foundation: 3D Website Design Spec (Front End Only)

## 0. Build instruction
Build a premium, mobile-first, fully animated 3D NGO website from this spec. **Front end only:** no backend, database or real payments. Use mock data from local JSON files so a backend can be connected later.

## 1. Concept: "Beej se Oorja" (from a seed, energy)
One continuous story told by scrolling. A glowing seed of light falls into the soil, sprouts and grows into a large tree. Each branch of the tree is one area of the foundation's work. At the end the tree stands full, under a warm sunrise, with the Donate call.

Style: soft low-poly 3D with layered illustrated depth (parallax), warm light, floating particles. Hopeful and calm, never sad or pity-based imagery.

## 2. Visual system
| Token | Value | Use |
|---|---|---|
| Forest | `#0F3D2E` | Dark backgrounds, headings |
| Leaf | `#4C9A5B` | Secondary, plantation |
| Marigold | `#F59E0B` | Energy glow, highlights |
| Saffron | `#E8622C` | Donate buttons only |
| Cream | `#FFF8EC` | Page background |
| Ink | `#1F2A24` | Body text |

- Headings: **Fraunces** (English), **Tiro Devanagari Hindi** (Hindi)
- Body: **Inter** (English), **Noto Sans Devanagari** (Hindi)
- Rounded corners 16px, soft shadows, glass cards over 3D scenes
- Check text contrast; use dark text on marigold and large bold white text on saffron buttons

## 3. Tech stack
- React + Vite + TypeScript + Tailwind CSS
- `three`, `@react-three/fiber`, `@react-three/drei`
- GSAP + ScrollTrigger (scroll-driven camera), Lenis (smooth scroll)
- Framer Motion (UI and page transitions)
- `react-router-dom`, `react-i18next` (Hindi/English)
- Build 3D from code (primitives, instancing, shaders). Optional `.glb` models: Draco compressed, licensed for use.

## 4. Home page: scroll story
| # | Section | 3D scene | Animation | Content |
|---|---|---|---|---|
| 1 | Hero | Sunrise, hills, glowing seed, birds, fireflies | Camera slowly pushes in; mouse/tilt parallax; headline rises letter group by group | "Sehat ki Oorja, har ghar tak" + Donate, Volunteer |
| 2 | About | Seed enters soil, roots spread | Roots draw with scroll | Short intro |
| 3 | Vision & Mission | Sprout with two leaves | Each leaf opens into a card | Vision, Mission |
| 4 | Health Camps | Village camp tent, medical kit, stethoscope | Tent unfolds, items drop in | Camp card + register |
| 5 | Health Awareness | Floating speech bubbles and heart | Heart beats, pulse line travels | Awareness topics |
| 6 | Women & Child Health | Two figures under a protective canopy | Canopy grows over them | Programme card |
| 7 | Ayurvedic / Herbal | Tulsi, neem, aloe, mortar and pestle | Plants rotate, leaf labels appear | Herbal awareness |
| 8 | Plantation for Health | Tree grows fully, saplings spread | Instanced leaves bloom | Plantation drive |
| 9 | Campaigns | 3D tilt cards with progress rings | Cards flip in, rings fill | Sample campaigns |
| 10 | Transparency | Stack of documents and shield | Documents fan out | Links to certificates |
| 11 | Donate | Full tree, golden particles | Particles flow toward the button on hover | Amount chips |
| 12 | Footer | Night sky, fireflies | Gentle drift | Contact, map, social |

A side progress indicator shows the tree growing as the user scrolls. Include a "Skip animation" button.

## 5. Other pages
Each inner page has a small 3D header from the same world, then clean readable content.

- **About Us, Vision & Mission**
- **Our Team / Directors:** flip cards
- **Our Work:** five pages, one per area
- **Projects / Campaigns:** list with filter; detail page with its own donation box
- **Gallery:** 3D carousel, grid and lightbox
- **News / Events, Blog:** list and detail pages
- **Transparency:** Registration, 12A, 80G, PAN, Audit Report, Annual Report; view and download cards
- **Contact:** Google Map embed, enquiry form, WhatsApp button

## 6. Donation UI (demo only)
- Tabs: One-time, Monthly, Yearly
- ₹500, ₹1,000, ₹2,500, ₹5,000, Custom
- Choose campaign or health camp; optional "In memory of / In honour of"
- Fields: name, email, phone, PAN, address
- Method icons: UPI, Cards, Net Banking, Wallets
- International (PayPal/Stripe): hidden behind a flag until the foundation confirms FCRA registration
- Final button shows: **"Demo only. No payment has been taken."** Never show a fake success or generate a real-looking receipt.

## 7. Forms, donor portal, admin
- Forms: Volunteer, Health Camp Registration, CSR/Corporate Partnership, Membership. Animated multi-step, validation, clear demo notice on submit.
- Donor portal: login screen, history table, receipt preview watermarked **SAMPLE**.
- Admin panel: UI mock for editing text, photos, banners, campaigns, gallery, news and reports; donation table with date and campaign filters; export buttons disabled and marked "needs backend". No 3D here.
- Floating WhatsApp button on every public page.

## 8. Motion rules
- Easing: `power3.out`; UI 200 to 400ms, scene transitions scroll-linked
- Magnetic buttons, card tilt, counters, text reveal, page transition as a leaf sweep
- Respect `prefers-reduced-motion`: replace 3D movement with still images and simple fades
- Animation must never block reading or hide the Donate button

## 9. Mobile and performance
- Lazy load 3D; show a seed loader with progress
- Mobile: fewer particles, lower pixel ratio (max 1.5), no heavy post-processing
- No WebGL: show layered 2D illustration
- Pause rendering when off screen
- Targets: first content under 2.5s on 4G, smooth scroll on mid-range Android

## 10. SEO basics
Unique title and description per page, semantic HTML with real text (not text inside canvas), alt text, Open Graph tags, sitemap. Leave placeholders for Google Analytics and Facebook Pixel IDs.

## 11. Content rules
Use clear placeholders such as `[Registration No.]`, `[80G No.]`, `[Director Name]`, `[Phone]`. **Do not invent** registration numbers, donor counts, beneficiary figures, testimonials or team members.

## 12. Needs backend later (out of scope)
Payment gateway, automatic 80G PDF, email/WhatsApp delivery, real login, admin saving, data export, backups, spam protection.

## 13. Done when
- All pages and forms open and work on mobile and desktop
- Home scroll story runs from seed to full tree
- Hindi/English switch works on every page
- Reduced-motion and no-WebGL fallbacks work
