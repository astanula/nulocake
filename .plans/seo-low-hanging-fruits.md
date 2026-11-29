# What Is Worth Having From Day One (Because the Cost Is Almost Zero)

## ✅ 1. Correct `site` URL in `astro.config.mjs`

**Why:**
- Required for proper sitemap generation
- Required for canonical URLs
- Required for Open Graph URLs

**How:**

```js
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://nulocake.pl"
});
```

---

## ✅ 2. Automatic Sitemap

**Why:**
- Helps Google discover all pages
- Almost free SEO value

**How:**

```bash
npm install @astrojs/sitemap
```

```js
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://nulocake.pl",
  integrations: [sitemap()]
});
```

Generated automatically during build:

```text
/sitemap-index.xml
```

or

```text
/sitemap.xml
```

(depending on Astro version).

---

## ✅ 3. robots.txt

**Why:**
- Tells search engines where the sitemap is
- Takes less than a minute to create

**How:**

`public/robots.txt`

```text
User-agent: *
Allow: /

Sitemap: https://nulocake.pl/sitemap-index.xml
```

---

## ✅ 4. Google Search Console

**Why:**
- Verify that Google indexes your site
- Detect SEO problems
- Request re-indexing after major updates

**How:**

1. Open Google Search Console.
2. Add your domain.
3. Verify ownership via DNS.
4. Submit your sitemap.

---

## ✅ 5. Unique Page Titles — DONE

**Done:** All public pages have one unique title. The Oferta and Galeria titles were improved to describe their content:

- `Torty na zamówienie – oferta i cennik | Nulo Cake`
- `Galeria tortów artystycznych | Nulo Cake`

**Why:**
- One of the most important SEO signals

**How:**

Home page:

```html
<title>Nulo Cake – Custom Artistic Cakes</title>
```

Contact page:

```html
<title>Contact | Nulo Cake</title>
```

Offers page:

```html
<title>Custom Cakes | Nulo Cake</title>
```

---

## ✅ 6. Meta Descriptions — DONE

**Done:** Every public page has a unique meta description. The Oferta and Kontakt descriptions now explain the content and available contact methods with page-specific Polish copy.

**Why:**
- Improves click-through rate from search results

**How:**

```html
<meta
  name="description"
  content="Custom artistic cakes for birthdays, weddings and special occasions. Handmade using premium ingredients."
/>
```

---

## ✅ 7. Canonical URLs

**Why:**
- Prevents duplicate-content issues

**How:**

```html
<link
  rel="canonical"
  href="https://nulocake.pl/custom-cakes/"
>
```

Ideally generated automatically from your Astro layout.

---

## ✅ 8. Open Graph Tags

**Why:**
- Produces rich previews when shared on:
  - Facebook
  - Messenger
  - WhatsApp
  - LinkedIn
  - Discord
  - X/Twitter

**How:**

```html
<meta property="og:title" content="Nulo Cake">
<meta property="og:type" content="website">
<meta property="og:url" content="https://nulocake.pl">
<meta property="og:image" content="/og-image.jpg">
<meta property="og:description" content="Custom artistic cakes">
```

Create:

```text
public/og-image.jpg
```

Recommended size:

```text
1200 × 630
```

---

## ✅ 9. One H1 Per Page

**Why:**
- Helps search engines and AI systems understand the page topic

**How:**

```html
<h1>Custom Artistic Cakes</h1>
```

Then use:

```html
<h2>Flavors</h2>
<h2>Gallery</h2>
<h2>Contact</h2>
```

---

## ✅ 10. Meaningful Image Alt Text

**Why:**
- Image SEO
- Accessibility

**How:**

Instead of:

```html
alt="cake"
```

Use:

```html
alt="Birthday cake with flowers created by Nulo Cake"
```

---

## ✅ 11. Contact Page — DONE

**Done:** The Kontakt page provides phone, email, a contact form, Instagram, Messenger, WhatsApp, and a click-to-load location map. The full address remains visible after the map loads, directions remain available, and the page states the confirmed pickup policy:

`Odbiór osobisty w Krzyszkowicach — godzina do ustalenia przy rezerwacji tortu.`

**Why:**
- Increases trust
- Supports local SEO
- Improves conversion

**Should Include:**

- phone number
- email address
- contact form
- service area
- Instagram link
- Facebook link (if applicable)

---

## ✅ 12. Business Information in Footer — DONE

**Done:** The shared footer now displays:

`32-445 Krzyszkowice 756 • kontakt@nulocake.pl`

The email is a visible, keyboard-focusable `mailto:` link. The information is configured centrally and appears on normal pages and snap-page footer docks.

**Why:**
- Local SEO signal
- Builds credibility

**How:**

```html
<footer>
  <p>Nulo Cake</p>
  <p>Warsaw, Poland</p>
  <p>kontakt@nulocake.pl</p>
</footer>
```

---

## ✅ 13. WebP Images

**Why:**
- Faster loading
- Better Core Web Vitals

**How:**

- Export images as WebP
- Use Astro Image (`astro:assets`) where possible

---

## ✅ 14. Lazy Loading Images

**Why:**
- Faster initial page load

**How:**

```html
<img
  src="/cake.webp"
  alt="Wedding cake"
  loading="lazy"
/>
```

---

## ✅ 15. Google Business Profile

**Why:**
- Often more important than the website itself for local businesses

**How:**

- Create or claim your Google Business Profile
- Add your website
- Upload photos
- Set business hours
- Collect reviews from customers

---

## ✅ 16. JSON-LD LocalBusiness Schema — DONE

**Done:** The Kontakt page publishes `Bakery` JSON-LD with the business name, telephone, email, street address, postal code, locality, and country. Values are sourced from the shared contact configuration. The production-domain `url` remains for the `nulocake.pl` migration work.

**Why:**
- Helps Google and AI models understand your business

**How:**

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Bakery",
  "name": "Nulo Cake",
  "url": "https://nulocake.pl"
}
</script>
```

A minimal version is enough initially.

---

## ✅ 17. Clean URL Structure

**Why:**
- Easier for users and search engines

**Good:**

```text
/custom-cakes/
/gallery/
/contact/
/faq/
```

**Bad:**

```text
/page1/
/content-123/
/index2/
```

---

## ✅ 18. Contact Form

**Why:**
- Higher conversion rate
- Works for visitors who do not want to call or use messaging apps

**Options:**

- Formspark

No backend required.

---

## ✅ 19. FAQ Section

**Why:**
- Excellent for GEO / AI search visibility
- Answers customer questions directly
- Provides content that AI systems can quote

**Examples:**

```text
How far in advance should I order a cake?
How much does a cake for 20 people cost?
Do you make lactose-free cakes?
Can I provide my own cake design?
Do you offer delivery?
```