# Flex Factory – Design System (for Cursor)

## Tailwind color config

```js
colors: {
  primary: "#FFC300",
  "primary-variant": "#E6A700",

  secondary: "#FF6A00",
  "secondary-variant": "#CC5200",

  highlight: "#FFD700",

  background: "#0A0A0A",
  surface: "#141414",
  card: "#1F1F1F",
  border: "#2A2A2A",

  muted: "#A0A0A0"
}
```

## Brand gradient

Use for: logo highlights, hero title, CTA buttons, hover effects.

```css
background: linear-gradient(
  90deg,
  #FFC300 0%,
  #FF6A00 50%,
  #FFD700 100%
);
```

In Tailwind: `bg-brand-gradient` (defined in `tailwind.config.ts`).

For gradient text: `bg-brand-gradient bg-clip-text text-transparent`.

## Design ratio

- **70%** dark background (background, surface, card)
- **20%** white text
- **10%** yellow/orange accent (gradient, primary, secondary)

Keeps the page premium, not cheap.
