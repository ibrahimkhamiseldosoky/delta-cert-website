# Delta Cert Website

Static website for Delta Cert, built with plain HTML, CSS and JavaScript. There is no framework, build step or third-party runtime dependency.

## Local preview

The site uses root-relative paths (`/css/style.css`, `/js/main.js`, `/logo-320.png`), so opening the HTML files directly with `file://` will not load the design correctly. Run a local HTTP server from the project root instead:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080/`.

## Structure

```text
deltacert.com/
├── index.html
├── 404.html
├── about/
├── contact/
├── faq/
├── courses/
│   ├── lead-auditor/
│   └── auditor-training/
├── iso-standards/
│   ├── index.html
│   └── ... (20 standard and scheme pages)
├── certified-company-search/
├── certified-personal-search/
├── personal-certifications/
├── sustainability/
├── blog/                    # interim page, noindex, not in main navigation
├── downloads/               # interim page, noindex, not in main navigation
├── cert/pdf/                # demonstration certificate PDFs (12345678.pdf, ...)
├── css/style.css
├── js/main.js
├── js/certificates.js       # mock certificate register for the verifier
├── js/verify.js             # certificate number lookup and PDF viewer
├── logo.png                 # original artwork, preserved
├── logo-320.png             # optimised display copy
├── robots.txt
├── sitemap.xml
├── .htaccess                # Apache configuration
└── docs/
    ├── OWNER-TODO.md
    └── DEPLOYMENT.md
```

## Design system

- Brand blue `#0e78d4` is retained as an accent.
- Primary buttons and text links use `#0b63af`, which gives white-on-blue contrast of 6.14:1.
- Muted text uses `#52657a`.
- Headings use a system serif stack; body text uses a system sans-serif stack.
- No Google Fonts, Font Awesome, icon CDN or external CSS/JS is loaded.
- The original logo artwork is unchanged. `logo-320.png` is a resized copy used for display.

## Content and trust rules

This revision removes content that could not be supported:

- No accreditation, international-recognition or “leading certification body” claim is made on the site.
- GMP, HACCP and Halal are presented as separate schemes, not DCS standards.
- DCS 10002 and DCS 31000 are presented as guidance frameworks, not certifiable standards.
- The certificate verifier on `/certified-company-search/` looks up a number in a demonstration register (`js/certificates.js`), shows the record and embeds the matching PDF from `cert/pdf/<number>.pdf`. It is clearly labelled as demonstration data and is not an authoritative register; a manual email route is also provided.
- The contact form has been removed. The contact page uses direct email and phone routes so messages are not silently lost.
- The blog and downloads pages are interim notices. They are `noindex` and are not linked from the main navigation.
- Legal policy links are not published because those pages do not exist. Privacy and terms are available on request.
- Social links are not published because official profiles have not been confirmed.

## JavaScript behaviour

`js/main.js` provides:

- A sticky-header shadow.
- An accessible desktop standards mega-menu (click, outside click, Escape, focus-out).
- An accessible mobile drawer with focus trapping, Escape handling, scroll lock and focus restoration.
- Guarded in-page smooth scrolling.

There is no loading screen, no injected stylesheet, no IntersectionObserver content hiding and no third-party script.

## Accessibility and SEO

- One meaningful `<h1>` per page.
- Skip link, landmarks, visible focus styles and programmatic labels.
- Native `<details>` elements for the FAQ and mobile submenu.
- Canonical URLs using `https://deltacert.com/`.
- Open Graph and Twitter metadata without an unverified social image.
- JSON-LD Organization data only on the homepage, using confirmed contact details.
- `sitemap.xml`, `robots.txt` and a `404.html` page.
- `noindex` on interim and unavailable pages.

## Testing status

- Static link, asset, heading, placeholder and metadata checks are run from the project root.
- Browser checks are performed through a local HTTP server.
- Production hosting has **not** been tested. See `docs/DEPLOYMENT.md`.

## Deployment

See `docs/DEPLOYMENT.md`. Do not upload `.git` or the `docs/` folder to the public web root.

## Owner input

See `docs/OWNER-TODO.md` for the facts, evidence and assets that must be confirmed before they can be published.
