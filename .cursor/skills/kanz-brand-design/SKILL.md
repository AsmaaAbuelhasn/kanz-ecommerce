---
name: kanz-brand-design
description: Enforces the official KANZ (كنز) luxury e-commerce visual identity — ivory, cream, champagne gold, charcoal tokens, typography, and UI rules. Use whenever creating or modifying any KANZ website interface, page, layout, component, color, button, card, form, or styling in this project.
---

# KANZ Brand Design

Apply this skill before creating or modifying any KANZ website interface. Luxury is subtle. Product photography stays the visual focus.

## Official Brand Identity

- Brand: KANZ (كنز)
- Tagline: A World of Treasures.
- Positioning: Modern International Luxury.
- Style: Minimalist, elegant, sophisticated, premium, editorial.

## Official Color Tokens

Use ONLY the following official brand colors:

| Token | HEX | Usage |
|---|---|---|
| brand-ivory | #F7F4ED | Main page backgrounds |
| brand-cream | #EFE9DD | Secondary sections |
| brand-gold | #C6A66B | Primary accent |
| brand-antique-gold | #A98952 | Hover states and secondary accents |
| brand-charcoal | #242321 | Headings and primary text |
| brand-gray | #77736B | Secondary text |
| brand-border | #DED6C8 | Borders and dividers |
| brand-white | #FFFFFF | Cards, forms and input backgrounds |

Do not introduce other hues, neon colors, saturated colors, or random gradients. Do not invert this palette for `prefers-color-scheme: dark`. KANZ stays on warm ivory.

## Color Application Rules

1. Use Warm Ivory (#F7F4ED) as the primary website background.
2. Use Soft Cream (#EFE9DD) to distinguish sections without creating harsh contrast.
3. Use Champagne Gold (#C6A66B) for buttons, icons, subtle highlights, and premium details.
4. Use Antique Gold (#A98952) for hover states and secondary interactions.
5. Use Deep Charcoal (#242321) for headings, navigation, and important text.
6. Use Warm Gray (#77736B) for descriptions and secondary information.
7. Use Beige Border (#DED6C8) for subtle separators and component borders.
8. Use Pure White (#FFFFFF) selectively for product cards, forms, and clean surfaces.

## UI Design Principles

- Luxury should feel subtle, never flashy.
- Avoid excessive gold backgrounds and decorative effects.
- Avoid neon colors, saturated colors, and random gradients.
- Use generous whitespace and consistent spacing.
- Prefer thin borders and soft, subtle shadows.
- Buttons should use elegant styling and clear hover states.
- Maintain readable typography and accessible contrast.
- Product photography should remain the visual focus.
- Design should feel consistent across all pages.

## Typography

No official typeface is designated. Keep the fonts already loaded by the app (Geist via `next/font` in `src/app/layout.tsx`) until a brand typeface is chosen. Do not add a new font family without permission.

- Headings: charcoal, medium or semibold, tight tracking, generous margin below.
- Body and descriptions: warm gray, relaxed line height (`leading-relaxed`).
- Navigation and labels: charcoal, small size, slight letter-spacing for an editorial feel.
- Prices and primary actions: charcoal or gold, never low-contrast gold on ivory for long text. Gold is for accents, icons, and button fills — not body copy.
- The Arabic wordmark كنز may appear beside KANZ. Do not switch the whole layout to RTL unless the page language is Arabic.

## Skill Execution Rules

Before modifying any UI:

1. Inspect the existing project.
2. Identify its framework and styling approach.
3. Check existing design tokens and components.
4. Apply KANZ's official colors consistently.
5. Preserve the existing functionality.
6. Verify responsive behavior.

## Technical Implementation

This project is Next.js (App Router) with Tailwind CSS v4. There is no `tailwind.config.js`. Design tokens live in `src/app/globals.css`.

- Create centralized CSS variables or design tokens.
- If Tailwind CSS is used, configure the brand colors in the appropriate theme configuration.
- Never duplicate color values across components unnecessarily.
- Reuse existing project architecture and styling conventions.
- Do not introduce a new UI framework without permission.

Define tokens once inside `@theme inline` so utilities are `bg-brand-ivory`, `text-brand-charcoal`, `border-brand-border`, and so on:

```css
@theme inline {
  --color-brand-ivory: #f7f4ed;
  --color-brand-cream: #efe9dd;
  --color-brand-gold: #c6a66b;
  --color-brand-antique-gold: #a98952;
  --color-brand-charcoal: #242321;
  --color-brand-gray: #77736b;
  --color-brand-border: #ded6c8;
  --color-brand-white: #ffffff;
}
```

Point the page background and default text at these tokens (`--background` / `--foreground` or `body` directly). Remove the scaffold dark-scheme override when applying the brand; it fights the ivory palette.

In components, use the utilities. Do not paste hex values into `className` or inline styles.

## Component patterns

**Page shell.** Ivory page, charcoal headings, gray supporting copy, cream band only when a section needs separation.

```jsx
<main className="min-h-full bg-brand-ivory text-brand-charcoal">
  <section className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
    <p className="text-xs tracking-[0.2em] text-brand-gold uppercase">KANZ</p>
    <h1 className="mt-4 text-4xl font-medium tracking-tight md:text-5xl">
      A World of Treasures.
    </h1>
    <p className="mt-4 max-w-xl text-brand-gray leading-relaxed">
      Supporting line in warm gray.
    </p>
  </section>
  <section className="bg-brand-cream">
    <div className="mx-auto max-w-6xl px-6 py-16 md:px-10">{/* content */}</div>
  </section>
</main>
```

**Primary button.** Gold fill, charcoal label, antique-gold hover. No heavy shadow, no gradient.

```jsx
<button
  type="button"
  className="inline-flex items-center justify-center bg-brand-gold px-6 py-3 text-sm tracking-wide text-brand-charcoal transition-colors hover:bg-brand-antique-gold"
>
  Shop the edit
</button>
```

**Quiet button.** Transparent, charcoal text, thin beige border, antique-gold border on hover.

```jsx
<button
  type="button"
  className="inline-flex items-center justify-center border border-brand-border bg-transparent px-6 py-3 text-sm text-brand-charcoal transition-colors hover:border-brand-antique-gold"
>
  View details
</button>
```

**Product card.** White surface, hairline border, image first. Shadow stays soft: `shadow-sm` at most.

```jsx
<article className="border border-brand-border bg-brand-white">
  <div className="aspect-[3/4] bg-brand-cream">{/* photography */}</div>
  <div className="space-y-1 px-4 py-4">
    <h2 className="text-sm text-brand-charcoal">Product name</h2>
    <p className="text-sm text-brand-gray">Category</p>
  </div>
</article>
```

**Form control.** White field, beige border, charcoal text, gold focus ring.

```jsx
<input
  className="w-full border border-brand-border bg-brand-white px-4 py-3 text-brand-charcoal outline-none focus:border-brand-gold"
/>
```

**Divider.** `border-brand-border` or `h-px bg-brand-border`. Do not use gold rules as decoration across a page.

## Spacing and elevation

- Section padding: `py-16` on small screens, `md:py-24` on larger screens.
- Content width: `max-w-6xl` centered, `px-6` / `md:px-10`.
- Stack gaps: `gap-6` to `gap-12`. Prefer space over extra chrome.
- Borders: 1px `brand-border`.
- Shadows: `shadow-sm` only, and only on cards or overlays that need lift. No colored shadows.

## Responsive guidelines

- Design mobile-first. Stack sections and product grids in one column, then `sm:grid-cols-2` and `lg:grid-cols-3` or `lg:grid-cols-4`.
- Keep horizontal page padding; do not let cards touch the viewport edge.
- Headings scale down on small screens (`text-3xl` / `md:text-5xl`). Do not shrink body text below `text-sm`.
- Buttons stay full-width on very narrow screens (`w-full sm:w-auto`) when they sit in a form or hero.
- Navigation that does not fit collapses. Do not shrink gold buttons until labels wrap into unreadability.
- Images use a fixed aspect ratio so grids do not jump.
- After UI changes, check a narrow viewport and a desktop viewport. Confirm contrast, tap targets, and that no section relies on hover alone.

## Checklist

- [ ] Only the eight official colors appear
- [ ] Hex values exist only in `src/app/globals.css`
- [ ] Page background is ivory; white is limited to cards, forms, and inputs
- [ ] Gold is an accent; antique gold is the hover
- [ ] Headings are charcoal; descriptions are warm gray
- [ ] Existing behavior still works
- [ ] Layout holds on a narrow and a wide viewport
