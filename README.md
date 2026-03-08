# Flex Factory

Streetwear and lifestyle brand — *Manufacturing the Drip.*

**Sneakers. Streetwear. Accessories.** Launching soon.

## Stack

- **Next.js** (App Router) + **TypeScript** + **Tailwind CSS**
- Brand palette: Electric Yellow `#FFC300`, Street Orange `#FF6A00`, Gold, on dark `#0A0A0A`

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure (future-ready)

- `src/components/` — Navbar, Hero, About, Products, WhoWeCaterTo, CTA, Footer
- `src/app/page.tsx` — Home (landing). When you add routes, create `app/shop/page.tsx`, `app/drops/page.tsx`, etc.
- `src/lib/constants.ts` — Instagram, routes (add `drops`, `shop`, `cart` here later)
- `CURSOR_EXTEND_PROMPT.md` — Prompt to extend into full e-commerce + **Drop Culture** (Flex Factory Drop #1, #2, …)

## Deploy

Build: `npm run build`  
Deploy the `.next` output to Vercel, Netlify, or any Node host.
