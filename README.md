# Za Fadez website

Static site. No build step, no dependencies (only Google Fonts: Archivo).

## Structure
- `index.html` (root)
- `assets/styles.css`, `assets/main.js`
- `assets/img/` (photos cropped from supplied screenshots, logo, favicon)

## Before launch
1. `assets/main.js`: set `PHONE` to enable click-to-call buttons.
2. `index.html`: paste the Booksy widget embed code into `#booksy-widget` and remove its `hidden` attribute.
3. Replace the `[... to be added]` placeholders (About story, phone, email).
4. Once you have a domain, make `og:image` an absolute URL and add `<link rel="canonical">`.
5. Swap in the original, full-resolution photos with the same filenames.

## Deploy to Cloudflare Pages
1. Push this folder to a GitHub repo (index.html at the root).
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git.
3. Pick the repo. Framework preset: None. Build command: leave empty. Output directory: `/`.
4. Save and Deploy. Add a custom domain under the project's Custom domains tab.
