# Speed optimization notes

Cause of the slowdown: hero videos (4 x 4-6 MB, 1280x720 with audio) and 3 huge
service images (Email Marketing.jpg 6.4 MB, 2 more at ~450 KB) were loaded on the homepage.

Done
- 4 hero videos re-encoded to 960x540, no audio, faststart: 17 MB -> 2.3 MB total (videos/hero-*.mp4)
- Poster image (videos/hero-*.webp) added to each video so the card shows instantly
- Email Marketing.jpg (6.4 MB) -> email-marketing.webp (~60 KB); hotel-booking and IT images resized to 900px
- Social share image 2 MB -> images/og-image.jpg (1200x630, ~100 KB)
- Hero: removed backdrop-filter over the playing video; no CSS blur on the side cards on phones
- Cache headers for /videos/ added to .htaccess, nginx, _headers and vercel.json
- JS rebuilt with npm run build (assets/ is fresh, old builds removed)

New file names are intentional: browsers cached the old heavy files for 1 year.

Deploy: upload index.html, assets/, images/, videos/, certificates/ + server config
(rename "htaccess" to ".htaccess" on Apache). Do NOT upload node_modules or old dist/ builds.
Removed from this package: node_modules (470 MB), dist/ (216 stale bundles), 5 unused videos.
