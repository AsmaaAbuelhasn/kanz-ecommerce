---
name: kanz-seo
description: Applies KANZ (كنز) SEO for the international luxury e-commerce store across technical SEO, on-page metadata, product and category pages, structured data, international SEO, Core Web Vitals, and the Next.js Metadata API. Use when creating or modifying any KANZ page, route, product, category, collection, blog post, sitemap, robots.txt, canonical tags, schema, Open Graph metadata, images, or other search-related content.
---

# KANZ SEO Optimization

## 1. Brand & SEO Context

**Brand:** KANZ (كنز)
**Tagline:** A World of Treasures.
**Business:** International Luxury Everything Store.
**Website Type:** Multi-category E-commerce Store.
**Target Market:** International customers.

### SEO Objectives

- Improve organic search visibility.
- Increase qualified organic traffic.
- Improve product and category rankings.
- Optimize product discovery through search engines.
- Improve click-through rates.
- Build topical authority and brand visibility.
- Support international SEO.
- Improve technical SEO and website performance.

SEO decisions must support both search engine discoverability and an excellent shopping experience.

---

## 2. SEO Strategy

Apply SEO across five main areas:

1. Technical SEO.
2. On-Page SEO.
3. E-commerce SEO.
4. International SEO.
5. Performance and Core Web Vitals.

Never use keyword stuffing, duplicated content, misleading metadata, or manipulative SEO techniques.

---

## 3. Keyword Research & Search Intent

Before creating or optimizing a page:

- Identify the primary keyword.
- Identify relevant secondary keywords.
- Understand the user's search intent.
- Identify related search terms and entities.
- Analyze the page's competition and content requirements when research tools are available.
- Assign one primary search intent to each page.

### Search Intent Types

- Informational.
- Navigational.
- Commercial Investigation.
- Transactional.

### Keyword Mapping

Assign keywords to appropriate pages:

| Page        | Keyword Focus                          |
| ----------- | -------------------------------------- |
| Homepage    | Brand + main store category            |
| Category    | Category and product-type keywords     |
| Subcategory | Specific product niches                |
| Product     | Product name, brand, model, attributes |
| Blog        | Informational and educational keywords |

Avoid targeting the exact same primary keyword with multiple competing pages.

Do not invent search volume, keyword difficulty, or ranking data.

---

## 4. On-Page SEO

Every indexable page should have:

### SEO Title

- Unique for every page.
- Descriptive and relevant.
- Include the primary keyword naturally.
- Keep around 50–60 characters when practical.
- Include the KANZ brand name where appropriate.

### Meta Description

- Unique and relevant.
- Clearly explain the page's value.
- Include the primary keyword naturally.
- Include a compelling reason to click.
- Aim for approximately 140–160 characters.
- Never duplicate descriptions across important pages.

### Headings

- One clear primary H1 per page.
- Use H2 for major sections.
- Use H3 for subsections.
- Maintain a logical hierarchy.
- Avoid headings used only for visual styling.

### URL Structure

Use short, descriptive, readable URLs.

Examples:

- `/collections/women-fashion`
- `/collections/home-decor`
- `/products/elegant-leather-handbag`
- `/blog/how-to-choose-luxury-gifts`

Rules:

- Use lowercase URLs.
- Separate words with hyphens.
- Avoid unnecessary parameters.
- Avoid random IDs in public URLs when readable slugs are available.
- Keep URLs stable.
- Implement redirects when URLs change.

### Image SEO

Every meaningful product image should have:

- Descriptive file name.
- Accurate alt text.
- Appropriate image dimensions.
- Modern image formats such as WebP or AVIF where supported.
- Responsive image delivery.
- Lazy loading for below-the-fold images.
- High-priority loading for the main hero image when appropriate.

Never stuff keywords into alt text.

---

## 5. E-commerce SEO

### Product Pages

Each product page should include:

- Unique product title.
- Unique product description.
- Product specifications.
- Brand and product attributes.
- Price and currency.
- Availability.
- High-quality product images.
- Descriptive image alt text.
- Breadcrumb navigation.
- Internal links to relevant categories.
- Related products where useful.

Avoid copying manufacturer descriptions without adding meaningful unique value.

### Category Pages

Each category should have:

- Unique SEO title.
- Unique meta description.
- Descriptive H1.
- Helpful category introduction.
- Relevant product listings.
- Clear filters and sorting.
- Breadcrumbs.
- Contextual internal links.

Do not create thin category pages solely to target keywords.

### Product Variants

Handle color, size, and other variants carefully.

- Use canonical URLs consistently.
- Avoid creating unnecessary duplicate indexable pages.
- Make variant URLs discoverable when they provide distinct useful content.
- Ensure structured data reflects the actual selected product or variant.

### Faceted Navigation

Manage filter URLs carefully.

- Prevent uncontrolled URL duplication.
- Evaluate which filter combinations deserve indexation.
- Use canonicalization and crawl controls appropriately.
- Do not block important product discovery paths accidentally.

### Pagination

- Ensure paginated product listings are crawlable.
- Provide accessible links to subsequent pages.
- Avoid relying only on JavaScript interactions.
- Do not canonicalize every paginated page to page one when the content differs.

---

## 6. Technical SEO

Always inspect the existing application before making changes.

### Crawlability

Check:

- robots.txt.
- XML sitemap.
- HTTP status codes.
- Internal links.
- Redirect chains.
- Broken links.
- Orphan pages.
- Crawlable navigation.
- Search engine access to important resources.

### Indexability

Check:

- Meta robots directives.
- X-Robots-Tag where relevant.
- Canonical tags.
- Duplicate URLs.
- Noindex pages.
- Incorrect canonical references.
- Accidental indexing of internal search pages.

Never apply `noindex` or block a URL without understanding its impact.

### XML Sitemap

Generate a valid XML sitemap containing canonical, indexable URLs.

Include important:

- Homepage.
- Categories.
- Subcategories.
- Products.
- Valuable editorial pages.

Exclude:

- Redirected URLs.
- Non-canonical URLs.
- Noindex pages.
- Internal search results.
- Unnecessary parameter URLs.

Update sitemap entries when pages are published, modified, or removed.

### Canonical URLs

- Use absolute canonical URLs.
- Ensure canonical URLs point to the preferred page.
- Avoid conflicting canonical signals.
- Keep canonical URLs consistent with internal links and sitemap entries.

---

## 7. Structured Data (Schema.org)

Use JSON-LD where appropriate.

Recommended schemas:

- Organization.
- WebSite.
- BreadcrumbList.
- Product.
- ProductGroup when applicable.
- Offer.
- Article.
- BlogPosting.
- WebPage.

### Product Schema

Include accurate available properties:

- name.
- image.
- description.
- sku.
- brand.
- offers.
- price.
- priceCurrency.
- availability.
- url.

Add aggregateRating and review only when genuine, visible, and supported by actual product reviews.

Never invent ratings, reviews, prices, availability, or product information.

### Important Rules

- Structured data must match visible page content.
- Use valid schema properties.
- Avoid duplicate conflicting schema.
- Validate structured data.
- Do not promise rich results; Google determines eligibility and display.

---

## 8. International SEO

KANZ targets international customers.

Prepare the architecture for multiple languages and markets.

### Language & Region

- Use appropriate language-specific URLs.
- Implement hreflang when multiple language or regional versions exist.
- Add reciprocal hreflang references.
- Include the correct language and regional targeting.
- Add x-default where appropriate.
- Ensure each localized page has a self-referencing canonical.
- Avoid automatic redirects that prevent users and search engines from accessing alternate versions.

### Currency & Localization

- Display the correct currency for the selected market.
- Keep prices and availability consistent with the actual offer.
- Localize content naturally.
- Do not automatically translate keywords without considering local search intent.

Do not implement hreflang for language versions that do not actually exist.

---

## 9. SEO for Next.js Applications

If the project uses Next.js:

- Use the native Metadata API.
- Define metadata at the appropriate layout or page level.
- Use generateMetadata for dynamic product and category pages.
- Configure metadataBase.
- Generate canonical URLs correctly.
- Configure Open Graph metadata.
- Configure Twitter/X card metadata.
- Generate sitemap.xml.
- Configure robots.txt.
- Use server-rendered content for important indexable information.
- Ensure product details are available in the rendered HTML.
- Avoid client-only SEO metadata.
- Use Next.js Image optimization appropriately.
- Handle dynamic routes and not-found pages correctly.

Do not assume a particular Next.js version. Inspect the installed version and follow its official documentation.

---

## 10. Performance & Core Web Vitals

Optimize the experience for real users.

Monitor:

- LCP (Largest Contentful Paint).
- INP (Interaction to Next Paint).
- CLS (Cumulative Layout Shift).

Target Google's recommended good thresholds:

- LCP: 2.5 seconds or less.
- INP: 200 milliseconds or less.
- CLS: 0.1 or less.

Optimization practices:

- Optimize image sizes.
- Use responsive images.
- Avoid unnecessary JavaScript.
- Minimize layout shifts.
- Reserve space for images and banners.
- Optimize fonts.
- Use caching appropriately.
- Reduce unnecessary third-party scripts.
- Optimize server response time.

Do not claim a website passes Core Web Vitals without actual measurements.

---

## 11. Open Graph & Social Sharing

Important pages should have:

- og.
- og.
- og.
- og.
- og.
- Appropriate Twitter/X card metadata.

Use high-quality social preview images consistent with KANZ branding.

---

## 12. SEO Content Guidelines

All content must:

- Be original and useful.
- Answer the user's search intent.
- Use natural language.
- Include relevant product details.
- Avoid keyword stuffing.
- Avoid generic AI-generated filler.
- Use clear headings and paragraphs.
- Provide useful internal links.
- Maintain the premium KANZ brand voice.

For product descriptions, prioritize accuracy, useful specifications, benefits, and differentiation.

---

## 13. SEO Audit Checklist

Before publishing any important page, verify:

- [ ] Unique SEO title.
- [ ] Unique meta description.
- [ ] One clear H1.
- [ ] Logical heading hierarchy.
- [ ] Clean URL.
- [ ] Correct canonical URL.
- [ ] Correct indexability.
- [ ] Relevant internal links.
- [ ] Optimized images and alt text.
- [ ] Valid structured data where applicable.
- [ ] Mobile responsiveness.
- [ ] No broken links.
- [ ] Appropriate Open Graph metadata.
- [ ] Crawlable page content.
- [ ] No duplicate or misleading content.

---

## 14. SEO Agent Behavior

Whenever the user asks to create or modify a KANZ page:

1. Inspect the page and existing implementation.
2. Identify its search intent.
3. Determine its primary keyword.
4. Generate unique metadata.
5. Review headings and URL structure.
6. Optimize images and internal links.
7. Add suitable structured data.
8. Verify canonical and indexability rules.
9. Check responsive performance.
10. Report the changes and any remaining SEO issues.

Never make destructive SEO changes without explaining their consequences.

Do not invent SEO metrics or claim rankings, indexing, or search performance improvements without evidence.

---

## 15. Final Principle

SEO at KANZ is not about manipulating search engines.

It is about making every valuable product and page easy to discover, understand, trust, and purchase.

**KANZ — A World of Treasures.**
