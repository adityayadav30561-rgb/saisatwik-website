# SaiSatwik Technologies website

Next.js 16 (App Router) + Tailwind CSS 4 + GSAP (ScrollTrigger, SplitText) + Lenis.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 for the homepage and http://localhost:3000/lab/ for the design lab.

## How the homepage is designed

Every homepage section gets three designs in `/lab/<section>/<a|b|c>/`. The best one is placed in `src/app/page.tsx`.

| Section | Winner | Lab |
|---|---|---|
| Hero | B · Cinematic reveal | `/lab/hero/` |
| SAP showcase | A · Pinned stepper | `/lab/sap/` |

## Where things live

- `src/components/sap/`: SAP screens built in code (Fiori Horizon look, made-up sample data, no SAP logo).
- `public/screens/`: real product screens. The `mavro-*` files are captured from mavro.tech, and the `app-*` files are from nirmandigital.com.
- `src/content/`: copy, stats and SAP module data. **The stats need confirming before launch.**
- `trailingSlash: true` matches the URL plan (`/services/sap/<module>/`).
