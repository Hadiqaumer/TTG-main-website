# Tech Twist Global – site files

## Deploying (unchanged)
Upload `index.html`, `assets/`, `images/`, `videos/` and `certificates/` (plus the config file for your host:
`.htaccess`, `_redirects`, `vercel.json` or `nginx.conf.example`) to your web root.
`/services` and `/contact` are client-side routes, so the host must fall back to index.html.

Run locally on Windows: `npm run dev` -> http://localhost:8080
This builds the current `src/` files before starting the local server.

## Source layout (new)
Every page and section now lives in its own file under `src/`:

    src/
      main.js                      entry point (mounts <App/>)
      App.js                       router: /  /services  /contact  404
      pages/
        Home.js                    assembles the home sections in order
        Services.js                /services page
        Contact.js                 /contact page
        NotFound.js                404
      sections/                    home-page sections (in page order)
        Hero.js  About.js  ServicesSection.js  CallCenterOps.js  WhyUs.js
        Achievements.js  Culture.js  Testimonials.js  Packages.js
        CaseStudies.js  ContactSection.js
      layout/   Navbar.js  Footer.js
      widgets/  ChatWidget.js  WhatsAppButton.js
      components/  SEO.js  SectionHeader.js  ui.js (shared Button etc.)
      lib/vendor.js                React, router, framer-motion, forms, icons (third-party)

Each section file contains its component plus its own data (text, lists, image paths).
To change the Home page order, edit the list inside `src/pages/Home.js`.

## Rebuilding after you edit src/
    npm install
    npm run build

This writes a new `assets/app-<hash>.js`, fingerprints the current stylesheet as
`assets/index-<content-hash>.css`, and updates `index.html` to load both new asset URLs.
The stylesheet content stays the same unless you edit it; a changed stylesheet gets a
new URL so browsers and CDNs cannot keep applying an older cached layout. It also creates
a fresh `dist/` folder automatically, containing the HTML, JavaScript, CSS, images, videos,
certificates, route fallbacks, and hosting configuration needed for deployment.

Note: the code in `src/` was recovered from the compiled site, so internal variable
names (e, t, s ...) are short, but component, page and file names are readable.
Optional: add images/opengraph.jpg (1200x630) for social share previews.

## Performance notes (optimized build)
- Photos converted to resized WebP (max 1200-1400px wide). Total image weight went from ~43 MB to ~3 MB.
  Culture/CallCenterOps now reference `images/*.webp` (l1, l2, l3, order, bio, bar, hard, v1, pos, b1, outbound, inbound).
- Unused heavy files (video, old logos, unreferenced photos) were removed from the deploy folder.
- Code splitting: `/services` and `/contact` load on demand; the home page below the hero loads in a
  separate chunk (`src/pages/HomeRest.js`) after the hero paints. `npm run build` also writes `modulepreload` tags.
- First hero slide is preloaded (`fetchpriority=high`); other images use `loading="lazy"`.
- Google Font CSS no longer blocks rendering.
- Caching + gzip configured in `.htaccess`, `nginx.conf.example`, `vercel.json`, `_headers`.
  IMPORTANT: upload index.html together with the whole `assets/` folder (new hashed filenames + chunk files).
