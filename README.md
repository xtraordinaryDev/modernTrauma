# Modern Trauma & EMDR Counseling - Website

Nine-page static site. No build step.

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
- [ ] Contact form w/ backend (Formspree/Netlify Forms)
- [x] sitemap.xml + robots.txt + OG images
- [ ] Deploy (Netlify/Vercel/Cloudflare Pages)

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