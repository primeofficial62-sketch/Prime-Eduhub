# PRIME EDUHUB

**Prepare. Practise. Progress.**

PRIME EDUHUB is a Nigerian education platform concept bringing examination preparation, CBT practice, learning resources, education updates and student opportunities together.

## Welcome page

The repository contains a responsive static landing page:

- `index.html` — page structure and content
- `styles.css` — responsive visual system and layouts
- `app.js` — mobile navigation, accessible interactions and hero slider

## Run locally

Open `index.html` in a browser, or start a local server:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Deployment

The static landing page is deployed on Cloudflare. The current Worker build serves the repository root as static assets; the deployment command is `npx wrangler deploy`.

## Brand direction

- Deep navy: `#070d1c`
- PRIME mint: `#31d3a2`
- Soft blue and ivory surfaces
- Editorial typography and responsive layouts

External photography is currently loaded from Unsplash and fonts from Google Fonts. Replace these with approved production assets when ready.
