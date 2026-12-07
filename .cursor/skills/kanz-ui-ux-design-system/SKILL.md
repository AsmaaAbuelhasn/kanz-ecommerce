---
name: kanz-ui-ux-design-system
description: Defines and enforces the KANZ luxury e-commerce UI/UX design system, including typography, spacing, layouts, components, interactions, and responsive behavior.
---

# KANZ UI/UX Design System

## 1. Brand Overview

**Brand:** KANZ (كنز)  
**Tagline:** A World of Treasures.  
**Positioning:** International Luxury Everything Store.  
**Design Direction:** Modern Luxury, Minimalist, Elegant, Editorial.

The interface must communicate luxury through simplicity, refined typography, generous whitespace, consistent layouts, and thoughtful interactions.

This skill works alongside the `kanz-brand-design` skill, which defines the official brand colors.

---

## 2. Typography System

Use a refined editorial typography system.

### Primary Fonts

- **Headings:** Cormorant Garamond.
- **Body and UI:** Inter.
- **Arabic Content:** IBM Plex Sans Arabic.

### Typography Scale

| Element | Desktop Size | Weight |
|---|---:|---:|
| Hero Heading | 64px | 500 |
| H1 | 48px | 500 |
| H2 | 36px | 500 |
| H3 | 28px | 500 |
| H4 | 22px | 600 |
| Body Large | 18px | 400 |
| Body | 16px | 400 |
| Small | 14px | 400 |
| Caption | 12px | 400 |

### Typography Rules

- Use Cormorant Garamond for elegant editorial headings.
- Use Inter for navigation, product details, prices, forms, and buttons.
- Use IBM Plex Sans Arabic for Arabic content.
- Maintain readable line heights.
- Avoid excessive font weights.
- Use letter spacing carefully for uppercase English headings.
- Never sacrifice readability for aesthetics.

---

## 3. Spacing System

Use a consistent 4px-based spacing scale.

| Token | Value | Usage |
|---|---:|---|
| space-1 | 4px | Tiny gaps |
| space-2 | 8px | Icon gaps |
| space-3 | 12px | Compact spacing |
| space-4 | 16px | Standard spacing |
| space-5 | 20px | Component spacing |
| space-6 | 24px | Card padding |
| space-8 | 32px | Section elements |
| space-10 | 40px | Content groups |
| space-12 | 48px | Large gaps |
| space-16 | 64px | Section spacing |
| space-20 | 80px | Major sections |
| space-24 | 96px | Editorial sections |

### Layout Rules

- Use a centered content container.
- Maximum content width: 1440px.
- Desktop horizontal padding: 48px.
- Tablet horizontal padding: 32px.
- Mobile horizontal padding: 20px.
- Maintain consistent vertical rhythm.
- Avoid overcrowded sections.

---

## 4. Buttons

Create reusable button variants.

### Primary Button
- Background: Champagne Gold (#C6A66B).
- Text: Deep Charcoal (#242321).
- Height: 48px.
- Padding: 24px horizontal.
- Border radius: 2px.
- Hover: Antique Gold (#A98952).
- Smooth transition: 200ms.

### Secondary Button
- Background: Transparent.
- Text: Deep Charcoal.
- Border: 1px solid Beige Border (#DED6C8).
- Hover: Soft Cream background.

### Text Button
- Transparent background.
- No visible border.
- Elegant underline or subtle color transition on hover.

### Button Behavior
- Include visible hover and focus states.
- Include disabled and loading states.
- Provide clear action labels.
- Use consistent sizing across the website.
- Avoid excessive rounded pill buttons.

---

## 5. Cards

### Product Cards

Every product card should include:

1. Product image.
2. Optional badge (New, Sale, Exclusive).
3. Wishlist button.
4. Product name.
5. Category or short description.
6. Price.
7. Optional original price.
8. Optional quick-add action.

### Product Card Styling

- Background: White (#FFFFFF).
- Image aspect ratio: 4:5.
- Border: Subtle Beige (#DED6C8), when needed.
- Border radius: 2px to 4px.
- Minimal shadow.
- Consistent image sizing.
- Clear spacing between image and product information.

### Category Cards

- High-quality editorial photography.
- Minimal text overlays.
- Elegant typography.
- Subtle image hover zoom.
- Consistent image proportions.

### General Cards

- Avoid excessive shadows.
- Avoid unnecessary borders.
- Keep content hierarchy clear.
- Maintain consistent internal padding.

---

## 6. Navigation System

### Desktop Header

The desktop navigation should include:

- KANZ wordmark.
- Main navigation links.
- Search action.
- Account action.
- Wishlist action.
- Shopping bag action.

Keep the header clean, balanced, and spacious.

### Mobile Header

- KANZ logo.
- Search icon.
- Shopping bag icon.
- Accessible menu toggle.
- Collapsible navigation drawer.

Navigation must remain intuitive on every screen size.

---

## 7. E-commerce Page Layouts

Use consistent page structures.

### Homepage

1. Announcement bar.
2. Main navigation.
3. Hero section.
4. Featured categories.
5. New arrivals.
6. Featured collections.
7. Exclusive offers.
8. Brand storytelling section.
9. Newsletter subscription.
10. Footer.

### Shop Page

- Page title and breadcrumbs.
- Product count.
- Filter and sorting controls.
- Responsive product grid.
- Pagination or load-more behavior.

### Product Details

- Product image gallery.
- Product title.
- Price and availability.
- Product options.
- Quantity selector.
- Add to Cart button.
- Wishlist action.
- Description and specifications.
- Shipping and returns information.
- Related products.

### Cart and Checkout

- Clear order summary.
- Readable product information.
- Transparent pricing.
- Easy quantity updates.
- Simple checkout steps.
- Visible validation and error messages.
- Mobile-friendly checkout experience.

---

## 8. Responsive Design

Use these responsive breakpoints as defaults:

| Device | Breakpoint |
|---|---|
| Mobile | 0–639px |
| Tablet | 640–1023px |
| Desktop | 1024–1439px |
| Large Desktop | 1440px+ |

### Product Grid

| Screen | Columns |
|---|---:|
| Mobile | 2 |
| Tablet | 3 |
| Desktop | 4 |
| Large Desktop | 4–5 |

### Responsive Rules

- Never allow horizontal overflow.
- Reduce heading sizes on smaller screens.
- Stack complex layouts vertically on mobile.
- Keep buttons easy to tap.
- Maintain readable product prices and descriptions.
- Use mobile-friendly filters and navigation.
- Preserve visual hierarchy at every breakpoint.
- Do not simply shrink desktop layouts; redesign the arrangement for mobile usability.

---

## 9. Interactions and Animations

Use subtle, purposeful interactions.

### Recommended Transitions

- Button hover: 200ms.
- Card hover: 250ms.
- Image zoom: 400ms.
- Dropdown: 200ms.
- Drawer: 250ms.

### Interaction Guidelines

- Use smooth transitions.
- Avoid excessive animations.
- Support keyboard navigation.
- Provide visible focus indicators.
- Respect reduced-motion preferences.
- Ensure interactive elements communicate their state.
- Never use animation that delays essential shopping actions.

---

## 10. Forms and Inputs

All forms must follow a consistent design.

- Height: 48px minimum.
- Border: 1px solid Beige Border.
- Background: White.
- Text: Deep Charcoal.
- Focus border: Champagne Gold.
- Clear labels.
- Helpful validation messages.
- Accessible error states.
- Consistent spacing between fields.

Apply this system to:
- Login.
- Registration.
- Search.
- Newsletter.
- Address forms.
- Checkout forms.

---

## 11. Accessibility and UX

- Maintain WCAG AA contrast wherever possible.
- Use semantic HTML.
- Add accessible labels to icon-only buttons.
- Ensure keyboard accessibility.
- Provide meaningful alternative text for product images.
- Never communicate important information through color alone.
- Make error messages clear and actionable.
- Keep navigation predictable.
- Optimize image loading and page performance.

---

## 12. Design Tokens

Use centralized design tokens.

Suggested CSS variables:

```css
:root {
  /* Typography */
  --font-heading: "Cormorant Garamond", serif;
  --font-body: "Inter", sans-serif;
  --font-arabic: "IBM Plex Sans Arabic", sans-serif;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;

  /* Layout */
  --container-max: 1440px;
  --radius-sm: 2px;
  --radius-md: 4px;

  /* Motion */
  --transition-fast: 200ms ease;
  --transition-normal: 300ms ease;
}
```

Use the official color tokens from the `kanz-brand-design` skill. Do not redefine or replace the official brand palette.

---

## 13. Development Rules

Before implementing any UI:

1. Inspect the existing project structure.
2. Identify the framework and styling system.
3. Check existing reusable components.
4. Read the KANZ brand color skill.
5. Follow this UI/UX design system.
6. Reuse existing components when possible.
7. Avoid unnecessary dependencies.
8. Preserve existing business logic.
9. Test desktop, tablet, and mobile layouts.
10. Verify accessibility and interaction states.

Do not rewrite the entire application just to apply the design system.

---

## 14. Do's and Don'ts

### DO

- Use generous whitespace.
- Maintain elegant typography.
- Use consistent component dimensions.
- Prioritize product photography.
- Keep layouts clean and intuitive.
- Build reusable components.
- Make mobile shopping effortless.

### DON'T

- Use random colors.
- Mix too many font families.
- Use excessive rounded corners.
- Add unnecessary gradients.
- Overuse shadows.
- Make every element gold.
- Overload the homepage with content.
- Sacrifice usability for decoration.

---

## 15. Final Design Principle

Every KANZ page should feel like part of one premium international shopping experience.

The goal is not simply to make the website beautiful.

The goal is to make it elegant, trustworthy, intuitive, accessible, and effortless to shop.

**KANZ — A World of Treasures.**
