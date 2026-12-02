# Knord Technologies website

The marketing site for Knord Technologies and its first product, Nityavali. React + Vite +
Tailwind CSS v4, deployed on Vercel.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run lint
```

## How it's put together

| Path | What it is |
| --- | --- |
| `src/App.jsx` | The home page: Nityavali-led, with Knord as the company behind it |
| `src/components/home/` | One file per section (hero, workflow story, modules, integrations…) |
| `src/components/site/` | Shared pieces: nav, footer, logos (`Marks.jsx`), smooth scroll, reveal animation |
| `src/styles/mock.css` | Animations for the product mock-ups and illustrations |
| `src/index.css` | Colours and fonts (the v2.0 look, one colour per product area) |
| `src/pages/PrivacyPage.jsx` | `/privacy` (and the shared `PolicyLayout`) |
| `src/pages/MedOrbitPage.jsx` | `/medorbit`: MedOrbit, the hospital growth CRM (its own colours and logo, `public/brand/medorbit`) |
| `src/pages/MedOrbitPrivacyPage.jsx` | `/privacy/medorbit` |
| `api/lead.js`, `lib/submitLead.js` | The demo form: Vercel function that sends leads to the Nityavali CRM |

Routes: `/` (home), `/nityavali` (same page, for older links and ads), `/medorbit` (MedOrbit product page),
`/privacy` (Knord / website policy), `/privacy/medorbit` (MedOrbit web and mobile app policy, also the app-store
privacy URL and the account-deletion page). MedOrbit enquiries from the demo form arrive in the CRM tagged `[MedOrbit]`.

## Things to know

- **Leads**: the demo forms post to `/api/lead` (Vercel function), which sends each lead to Nityavali's *Website
  form* lead source of the Knord workspace, server to server (`DEFAULT_FORM_URL` in `lib/submitLead.js`, form
  `wf_b2e32336734776b6a07f`; override with `NITYAVALI_FORM_URL`). No secret is needed. The first line of each lead's
  note names the product (`Product: Nityavali` / `Product: MedOrbit`), with the page address and UTM tags. If
  Nityavali refuses a lead, the visitor sees its reason and Vercel's function log has the details. Only when
  Nityavali cannot be reached does it fall back to the older secret webhook (`NITYAVALI_WEBHOOK_SECRET`), if set.
- **Logos**: Knord's mark is drawn in `src/components/site/Marks.jsx` (K with an orange arrow). Nityavali uses its
  2026-11 logo (navy N with bars and an orange arrow) as PNGs in `public/brand/nityavali` (light and dark versions; source:
  branch `brand/nityavali-logo-2026-11` of Knord-Nityavali). MedOrbit's artwork is in `public/brand/medorbit`. The tab
  icon is the Nityavali icon (`index.html`).
- **Integration logos** come from the `simple-icons` package. Only show tools the app really
  connects to.
- **Example data**: names and figures in the product mock-ups (Sunrise Clinics, ₹4.2Cr…) are
  examples, not customers.
- **Branches**: `main` is live on Vercel. Work on a branch; Vercel builds a preview for it.
