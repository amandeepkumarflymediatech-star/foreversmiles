# Forever Smiles Website Archive (Next.js Migration Kit)

Extracted from `https://foreversmiles.in/`.

## Summary
- **Total Pages Crawled:** 30 (all HTTP 200)
- **Pages in `sitemap.xml`:** 15
- **Additional Discovered Internal Pages:** 15 (service pages + `/testimonial-videos`)
- **Same-Origin Assets Downloaded:** 245 (images, videos, favicons, CSS, JS)
- **External Assets Referenced:** 4 (Font Awesome CDN, OwlCarousel CDN, Google Fonts)

## Directory Structure
- `public/` — All downloaded static assets preserving original site paths (`/assets/...`, `/css/...`, `/js/...`, `/favicon.ico`), ready to copy into Next.js `public/`.
- `site-data/pages/<slug>.json` — Structured JSON per page containing complete SEO metadata (`<title>`, `<meta>`, canonical, OpenGraph, Twitter tags, JSON-LD schemas), headings, sections, forms, links, media, and dynamic JS data (hero slides, gallery cases, patient before/after pairs).
- `site-data/seo-summary.json` & `site-data/seo-summary.csv` — Site-wide SEO audit table across all 30 routes.
- `site-data/global.json` — Shared header navigation, footer, GTM ID (`GTM-PR93BQ6R`), stylesheets, `robots.txt`, and `sitemap.xml`.
- `site-data/pages-index.json` — Route index mapping every URL to its JSON, Markdown, and raw HTML files.
- `site-data/media-manifest.json` — Complete asset inventory with HTTP status, MIME type, byte sizes, and local paths.
- `content-markdown/<slug>.md` — Clean Markdown + YAML frontmatter export for each page.
- `raw-html/<slug>.html` — Verbatim raw HTML snapshots for every page, plus `robots.txt` and `sitemap.xml`.

## Next.js Migration Notes
- **Metadata:** Map each page's `seo` object in `site-data/pages/<slug>.json` to Next.js `export const metadata` (`title`, `description`, `alternates.canonical`, `robots`, `openGraph`, `twitter`) and render `seo.jsonLd` via `<script type="application/ld+json">`.
- **Fonts & Analytics:** `Mulish` and `Playfair Display` (via `next/font/google`), Google Tag Manager `GTM-PR93BQ6R`.
- **Forms:** All booking, contact, and blog consultation forms post to `/api/contact` (`src/app/api/contact/route.ts`), which persists submissions to MySQL (`src/lib/db.ts`) and sends email via `nodemailer` (`src/lib/mailer.ts`), redirecting to `/thankyou` on success.
- **Embeds:** `/contact-us` includes a Google Maps `<iframe>`; `/testimonial-videos` has 22 self-hosted MP4 videos under `public/assets/videos/testimonial-videos/`.

## Database (MySQL), Email (Nodemailer) & Admin Panel (`/admin`)
1. Create the MySQL database using `database/schema.sql` (all tables — `inquiries`, `blogs`, `seo_pages`, and `site_settings` — are also auto-created and auto-seeded on first request once the database exists):
   ```powershell
   mysql -u root -p < database/schema.sql
   ```
2. Copy `.env.example` to `.env.local`:
   ```powershell
   Copy-Item .env.example .env.local
   ```
3. Set your MySQL credentials (`DATABASE_URL` or `MYSQL_*`), Admin Panel credentials (`ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`), and SMTP credentials (`SMTP_*`, `MAIL_TO`, `MAIL_FROM`). For Gmail, use an App Password as `SMTP_PASS`.
4. Optionally set `MAIL_SEND_PATIENT_CONFIRMATION=true` to also send an auto-reply confirmation email to the patient.
5. Run locally:
   ```powershell
   npm run dev
   ```
6. Open `/admin` (`http://localhost:3000/admin`) to manage Blogs, SEO Metadata, Global Header & Footer Scripts, and Bookings/Inquiries.
