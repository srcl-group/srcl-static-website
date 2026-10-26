# Static hosting performance

Run `npm run build -- --webpack` to produce the cPanel export in `out/`.
The `prebuild` hook generates responsive WebP images and their loader manifest.
`npm run dev` generates them too. Generated assets are ignored by Git; original
photos remain in `public/assets/`.

Deploy the complete `out/` contents, including `assets/optimized/` and
`map-projects.json`. Upload assets before replacing pages. Keep existing hashed
assets available for visitors who still have an older page open.

The image loader selects a prebuilt width. Content hashes change the filename
when a source image changes, allowing immutable caching without stale photos.
To change encoder settings, update the fingerprint version in
`scripts/build-responsive-images.mjs` as well.

The homepage district map loads its JavaScript and compact project data when
it comes within 400 pixels of the viewport. Its district/count text alternative
remains in the initial HTML. The hero text renders immediately. The background
video starts after page load on desktop, and stays off for mobile, reduced
motion, and supported data-saving/2G preferences.

Measured production artifacts on 26 October 2026:

| English homepage | Before | After | Reduction |
| --- | ---: | ---: | ---: |
| HTML | 1,336,535 bytes | 265,886 bytes | 80.1% |
| HTML compressed with gzip | 374,644 bytes | 40,426 bytes | 89.2% |
| Initially referenced JavaScript, uncompressed | 1,788,416 bytes | 800,923 bytes | 55.2% |

These sizes describe build artifacts; browser timings depend on connection and
device. Browser checks covered mobile navigation, English/Bengali map loading
and selection, gallery images, desktop video, and horizontal overflow.

One live mobile comparison at 2 Mbps, 150 ms simulated latency, and 4× CPU
slowdown recorded LCP of 4.44 seconds before and 3.32 seconds after. Resource
transfers during the same 20-second observation dropped from 3.67 MB to 0.63 MB
(excluding the HTML document). Neither run reported a browser runtime exception.

The hosting account reached its 1 GB quota during publication. The verified
pre-deployment backup was retained in the ignored `hosting-backups/` directory
of the workspace. Hosting had approximately 195 MB free after deployment.
