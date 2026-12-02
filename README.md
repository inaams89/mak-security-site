# MAK Security website (Next.js rebuild)

A static rebuild of www.mak-security.co.uk. It copies the WordPress site's design, text, images and **every URL** (trailing slashes included), so existing Google rankings carry over.

## Why it's fast
- 100% static HTML (`output: "export"`). There's no PHP, database or WordPress plugins, and pages are served straight from Vercel's CDN.
- All images are converted to WebP with width and height set, and they lazy-load. The original `.jpg`/`.png` files are kept at the same `/wp-content/uploads/...` paths, so old image links and Google Images entries still work.
- Fonts are self-hosted (Lato + Source Sans 3), with no Google Fonts request.
- The menu, hero slider and testimonial carousel are pure CSS. The only JavaScript on the page is the call-back form.

## SEO built in
- Each page keeps its original title, meta description and canonical URL.
- `sitemap.xml` and `robots.txt` are generated automatically.
- Schema: `SecurityService` (LocalBusiness) on every page, `BreadcrumbList` on inner pages, and `Article` on news posts.
- Each page has exactly one H1.

## Run / deploy
```bash
npm install
npm run dev        # local preview at http://localhost:3000
npm run build      # outputs static site to /out
```
Deploy: push to GitHub, then import it in Vercel. No settings are needed (Vercel detects Next.js). `vercel.json` adds cache headers and a few redirects.

### Call-back form
In Vercel, set the env var `NEXT_PUBLIC_FORM_ENDPOINT` to a webhook URL, for example an n8n Webhook node. The form POSTs JSON: `name, email, subject, phone, page, submittedAt`. Until you set it, the form shows "please call" on submit.

## Editing content
- Inner pages, news posts and legal pages: `content/pages.json` (HTML per page)
- Menu, phone, email, threat level, testimonials, footer links: `lib/site.ts`
- Homepage: `app/page.tsx`
- To add a news post, add an entry to `pages.json` with key `news/<slug>` and a `date`.

`scripts/import_export.py` is the one-off importer that converted the scraped WordPress export into `content/` and `public/`.

## Before switching DNS — must do
1. **Policy pages (~45 `/pol-xx-…/` and `/man-xx-…/` URLs)** aren't migrated yet. Add them to `pages.json` (or redirect them), otherwise they'll return 404.
2. **Modern Slavery Statement** and **Carbon Reduction Plan**: the live pages embed documents (PDFs), and the scrape only got the headings. Upload the PDFs to `public/` and link them.
3. **Old news posts linked from page content** that weren't migrated: `/news/key-holding-services-manchester/`, `/news/security-services-manchester/`, `/news/event-security-manchester/`, `/news/sia-makes-a-further-reduction-to-the-sia-licence-fee/`, `/news/car-park-security-manchester/`, `/news/key-holding-response/`, `/commercial-key-holding-manchester/`. Migrate or redirect them.
4. `/dog-handling/` is already a 404 on the live site, so it temporarily redirects to Contact.
5. The Google Reviews widget (third-party) wasn't copied. Social icons and testimonials were.
6. After launch: submit `sitemap.xml` in Google Search Console and watch the Coverage report for 404s.
