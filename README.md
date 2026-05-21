# Pollos Asados Moraga — Landing

Single-page landing for the asador. Built as a static site — no build step, no framework install. Open `Pollos Asados Moraga.html` in any modern browser and it runs.

## Files

| File | What it is |
| --- | --- |
| `Pollos Asados Moraga.html` | Entry point. Loads React + Babel from a CDN and runs `app.jsx` in-browser. |
| `styles.css` | All styling — brand palette (red `#d8201f`, brown `#2a1a12`), type, layout, puzzle-piece transitions. |
| `app.jsx` | React components: hero, marquee, values, product sections (chicken / fries / churros / chocolate / croquetas), contact. |
| `assets/logo-moraga.png` | Brand logo used in the nav bar. |

## Running locally

Because the page loads scripts via `<script type="text/babel">`, you need to serve it over HTTP (not `file://`) for the modules to load cleanly. Easiest:

```bash
# Python
python3 -m http.server 8000

# Or Node (if you have it)
npx http-server -p 8000
```

Then open <http://localhost:8000/Pollos%20Asados%20Moraga.html>.

## What needs real content

Every image is a placeholder — a hatched rectangle with a label telling you what photo goes there (e.g. *"Pollo entero asado · full-bleed · 1000×1200"*). Search `<Placeholder` inside `app.jsx` to find them. Replace each one with `<img src="assets/your-photo.jpg" alt="…" />` once you have real photography.

Confirm before publishing:

- Address (`Calle Moraga, 24`)
- Phone (`+34 606 380 940`)
- Email (`hola@pollosmoraga.es`)
- Hours block at the bottom of `app.jsx`
- All prices on the product cards

## Production build (optional)

If you want to ditch the in-browser Babel transformer for faster load:

1. Install Vite or Parcel.
2. Move React + ReactDOM to npm imports.
3. Precompile `app.jsx` to plain JS.

The current setup is fine for a small-business landing — Babel-in-browser adds ~1s of warmup but everything else is static.
