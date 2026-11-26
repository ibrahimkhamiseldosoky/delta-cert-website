# Deployment

This is a static site. There is no build step and no server-side application.

## Assumptions

- The site is served from the domain root: `https://deltacert.com/`.
- Root-relative paths (`/css/style.css`, `/js/main.js`, `/logo-320.png`) are therefore required.
- The production host is not known. The included `.htaccess` is for Apache-compatible hosting. If the host uses Nginx, a CDN or a static platform, configure the equivalent rules in that platform.

Production has **not** been tested by this project. The checks below must be completed against the real host.

## Files to deploy

Deploy the public site files only:

```text
index.html
404.html
about/
contact/
faq/
courses/
iso-standards/
certified-company-search/
certified-personal-search/
personal-certifications/
sustainability/
blog/
downloads/
css/
js/
logo-320.png
robots.txt
sitemap.xml
.htaccess
```

## Files to exclude

Never upload these to the public web root:

- `.git/` and all Git metadata.
- `docs/` (internal owner and deployment notes).
- Any local backup, temporary or editor file.
- The original `logo.png` is not required at runtime. Keep it in the source repository, but it does not need to be deployed. If it is deployed, it is not referenced by any page.

The site itself does not generate a deployment bundle. Exclude these paths in the host, CDN or deployment tool. Do not rely on `robots.txt` to hide internal files.

## Apache configuration

`.htaccess` provides:

- Directory listing disabled.
- `index.html` as the directory index.
- `404.html` as the error document.
- UTF-8 default charset.
- Basic security headers.
- Compression for HTML, CSS, JavaScript, JSON and SVG.
- Short cache lifetimes for CSS/JS and longer cache lifetimes for PNG.

Confirm that the host allows `.htaccess` overrides. If it does not, configure the same behaviour in the host control panel.

## HTTPS and canonical host

1. Serve the site over HTTPS.
2. Redirect `http://` and `www.` to the canonical `https://deltacert.com/` host.
3. Keep the canonical URLs in the HTML and `sitemap.xml` aligned with the live host.
4. Do not enable HSTS until HTTPS is confirmed on every subdomain that should use it.

## 404 behaviour

The host must return HTTP 404 for missing pages and serve `404.html`. Do not return a 200 status for missing pages.

## Caching

The included cache lifetimes are deliberately short. After changing CSS or JavaScript, either purge the CDN cache or add a version query string to the asset URL in the HTML. The current pages use unversioned `/css/style.css` and `/js/main.js` paths.

## Verification checklist

After deployment, test:

- [ ] Homepage loads over HTTPS with no mixed content.
- [ ] CSS, JavaScript and `logo-320.png` load from the domain root.
- [ ] Every link in the header, mega-menu, mobile menu, footer and sitemap resolves.
- [ ] A missing URL returns HTTP 404 and shows the custom page.
- [ ] `https://deltacert.com/robots.txt` and `https://deltacert.com/sitemap.xml` are reachable.
- [ ] Canonical URLs match the live host.
- [ ] `noindex` pages are not in the sitemap.
- [ ] Mobile menu opens, closes, traps focus, closes on Escape and restores focus.
- [ ] Desktop standards menu opens by keyboard and closes on Escape.
- [ ] No horizontal scrolling at 320 px, 360 px, 390 px, 768 px, 1024 px and 1440 px.
- [ ] Certificate verification page loads, returns the sample record for a demo number and displays its PDF from `/cert/pdf/`, and is still labelled as demonstration data.
- [ ] Contact links use `mailto:` and `tel:` and do not post to `#`.
- [ ] No `.git` directory, `docs/` folder or source-only file is publicly reachable.

## Not configured here

- Certificate register or verification API.
- Contact-form endpoint.
- Analytics, advertising or consent-management platform.
- Payment or applicant portal.
- Arabic localisation or RTL layout.

These require owner decisions and, where applicable, a backend or third-party service.
