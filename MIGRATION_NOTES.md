# Migration & Customization Notes

Use this guide when updating the SWELL landing page template for production.

## 1. Rebranding & Custom Copy

All copy, brand names, metadata settings, and color palette definitions are housed in `lib/content.ts`.

To change layout wording or logo settings:
1. Open [lib/content.ts](file:///Users/caleb/AI/templates/swell/lib/content.ts).
2. Edit the `siteContent` or `PALETTES` arrays.
3. The layout, logos, metadata, and JSON-LD schemas will update dynamically on compile.

---

## 2. Setting Up Production Images

In this template, images are dynamically downloaded from Pexels during development using:
`node scripts/fetch-images.mjs "<query>" <quantity> <orientation> <destination>`

For actual client projects:
1. Replace the temporary images inside `public/images/` with final custom-cropped photographs.
2. Retain the filenames `hero.jpg`, `water.jpg`, `instructor.jpg`, and `gallery01.jpg` to `gallery05.jpg` to avoid rewriting references.
3. Ensure image formats are standard (JPEG/PNG/WebP/AVIF) and correctly sized.

---

## 3. SEO & Analytics Production Configuration

1. In [lib/content.ts](file:///Users/caleb/AI/templates/swell/lib/content.ts), update the `metadata` object:
   - `url`: Set your production domain name (e.g. `https://yoursurfschool.com`).
   - `title` & `description`: Update text tags to target local geo-keywords.
2. Update the JSON-LD structure inside [app/layout.tsx](file:///Users/caleb/AI/templates/swell/app/layout.tsx) if you need to add custom opening hours or review stars.
