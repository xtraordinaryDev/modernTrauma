# Modern Trauma & EMDR Counseling - Website

Static site, no build step. Nine core pages plus a resources page and a blog.

## Previewing locally

Serve the folder - don't open the files by double-clicking them:

```
python -m http.server 8123
```

Then visit http://localhost:8123.

YouTube refuses to embed on `file://` pages, so Stacey's welcome video on about.html
will not play if you open the HTML directly from disk. The play button detects this
and opens YouTube in a new tab instead, but the inline player only works over http.

## Pages

- index.html - homepage (hero, meet Stacey, who we help, EMDR band, booking, FAQ)
- emdr.html - EMDR explained (phases, telehealth EMDR)
- specialties.html - 6 specialties
- charlottesville.html - in-person office (UVA students + nearby teens, young adults, women)
- about.html - bio, welcome video, licenses & certifications
- rates.html - rates, insurance, booking steps, FAQ
- contact.html - booking flow (state + session type -> Headway link)
- resources.html - EMDR resource library (videos, organizations, books, grounding tools, crisis lines)
- blog.html - blog index with client-side topic filtering
- blog-*.html - individual posts (one file per post)
- privacy.html - website privacy policy
- terms.html - website terms of service

## Stack

Plain HTML/CSS/JS with a shared styles.css and site.js. Google Fonts (Cormorant + Montserrat).

Brand palette: espresso `#4A4038`, caramel `#B0895A`, tan `#E0D2C0`, oat `#EDE4D6`, latte `#F7F1E8`.

## Imagery

- `stacey.jpg` / `stacey-sm.jpg` - headshot, resized from the supplied IMG_3548.PNG
- `hero-still.jpg`, `coffee-still.jpg` - coffee-toned stills for the homepage hero and interior bands
- `calm-still-life.jpg`, `warm-light-texture.jpg` - generated stand-ins, replace with real photos when available

## Licenses shown on about.html

Transcribed from Stacey's LinkedIn credentials (NJ LPC 37PC01138700,
VA LPC 0701015759, NC LCMHC 21307, NBCC NCC/CCMHC 1627944).

Confirm remaining licenses are current before each deploy.

## TODO

- [x] Homepage hero (static coffee-toned still; video footage retired)
- [x] Real photo of Stacey on about.html
- [x] Welcome video on about.html (click-to-play, YouTube dR4HLChH8QU)
- [ ] Replace generated stand-in imagery with real photos
- [ ] Per-specialty landing pages for SEO (anxiety.html, grief.html, ...)
- [ ] **Stacey to review and approve the three seed blog posts** (see Blog below)
- [ ] Confirm the book list on resources.html matches what Stacey actually recommends
- [ ] Contact form w/ backend (Formspree/Netlify Forms)
- [x] sitemap.xml + robots.txt + OG images
- [ ] Deploy (Netlify/Vercel/Cloudflare Pages)

## Resources page

`resources.html` was built from the reference Stacey liked - the EMDR resources block on
thecollaborativetherapy.com/services/emdr/ - expanded into a full page.

Sections: explainer videos, trusted organizations, books, grounding exercises, crisis lines.

The videos reuse the click-to-play pattern from `about.html`: nothing is requested from
YouTube until the visitor presses play, and the poster frames are local brand stills rather
than YouTube thumbnails, so the page makes no third-party request on load. Video IDs in use
(all verified live via YouTube oEmbed):

- `wQAUzUN0UGY` - "What is EMDR therapy?" (EMDRIA)
- `Pkfln-ZtWeY` - "Introduction to EMDR Therapy" (EMDRIA)
- `9uE04Blfd-Q` - "Prince Harry and Evan Rachel Wood Do EMDR Therapy" (Inside Edition)

To swap a video, change `data-video` and `data-title` on the button plus the "Watch on
YouTube" href in the caption below it.

Crisis numbers and external links should be re-checked before each deploy - hotline numbers
change, and a dead link on this page matters more than a dead link anywhere else on the site.

## Blog

`blog.html` is the index; each post is a standalone `blog-*.html` file. There is no build
step and no feed - adding a post means copying an existing post file and adding a card to
the grid in `blog.html`.

To add a post:

1. Copy any `blog-*.html`, rename it, and update `<title>`, meta description, canonical,
   `og:url`, the JSON-LD `BlogPosting` block (headline, dates, url, `articleSection`), the
   hero, and the body.
2. Add an `<article class="post-card">` to `#blogGrid` in `blog.html` with a `data-cat`
   matching one of the filter chips (`emdr`, `tools`, `college`). New topic? Add a chip with
   a matching `data-filter` - the filter JS in `site.js` picks it up with no other changes.
3. Add the URL to `sitemap.xml`.
4. Update the "next post" link in the `post-foot` of the previous post.

Filtering is progressive enhancement: with JS off every post stays visible.

**The three seed posts are drafts written for Stacey, not by her.** They carry her byline and
credentials, so she needs to read and approve (or rewrite) each one before this goes live -
both because it is her clinical voice and because of licensing-board advertising rules in NJ,
VA, and NC. The publish dates are placeholders; set real ones when she signs off.

## SEO

Canonical URLs, Open Graph tags, and `sitemap.xml` assume the live domain is:

`https://moderntraumatherapy.com`

If the site goes live on a different host (www, Netlify subdomain, GitHub Pages), update that origin in:

- every page's `<link rel="canonical">` and `og:url`
- JSON-LD `@id` / `url` values
- `robots.txt` Sitemap line
- `sitemap.xml` `<loc>` values
- the domain printed on `assets/images/og-share.jpg`

After deploy:

1. Submit `https://moderntraumatherapy.com/sitemap.xml` in [Google Search Console](https://search.google.com/search-console) and Bing Webmaster Tools.
2. Confirm the homepage, About, and EMDR pages are indexed.
3. Create or update a Google Business Profile for the Charlottesville office: 501 Faulconer Dr Ste 2C, Charlottesville, VA 22903.