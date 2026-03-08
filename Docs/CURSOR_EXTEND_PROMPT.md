# Cursor prompt: Extend Flex Factory into full e-commerce

Use this prompt when you want to grow the landing into a full store.

---

## Prompt (copy-paste)

```
Create a modern streetwear landing page for a brand called Flex Factory.

Design language:
- Dark theme
- Yellow, Orange, Gold palette
- Minimal streetwear aesthetic
- Inspired by Nike, Yeezy Supply, and Hypebeast style

Sections required:
Navbar
Hero
About Brand
Product Categories
Gen-Z Target Audience
Instagram CTA
Footer

Tech stack:
Next.js
TailwindCSS
Component based architecture

Important:
Structure the code so it can later support an ecommerce store with:
- products
- cart
- checkout
- user accounts

Make the UI responsive and modern.
```

---

## Drop Culture (recommended next step)

Instead of a normal “Shop” page, use **drops**:

- **Flex Factory Drop #1** – first release (e.g. caps + one tee)
- **Flex Factory Drop #2** – next release

Streetwear brands grow faster with limited drops. Suggested structure:

- `/drops` – list of past/upcoming drops
- `/drops/[slug]` – single drop (products, countdown, “Notify me”)
- Navbar: add “Drops” link when you launch

Keep the existing landing (Hero, About, Products, CTA) and add these routes without rewriting the homepage.
