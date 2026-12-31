# Otto — the AI car concierge

A marketing site for a fictional car-matching product, built as a portfolio piece.
The matcher is not a mockup: the scoring model runs in the browser and re-ranks the
shortlist every time you move a control.

![Otto hero](docs/preview.png)


## Stack

- **React 19 + TypeScript**, bundled with **Vite**
- Hand-written design system (CSS custom properties, no UI kit) and no animation library
- Instrument Serif / Instrument Sans self-hosted through `@fontsource`
- Photography from Wikimedia Commons (CC BY-SA 4.0 / CC BY 4.0), credited in the footer

## What is in it

- **Hero** with a live match badge and a "why it ranked" card
- **The matcher** — use-case chips, a budget slider and priority toggles feed a scoring
  function that weighs budget fit, use-case overlap and the priorities you pick. The
  shortlist re-ranks and re-animates as you change anything
- **Comparison** — pick any two cars and the stronger number in each row is marked
- **Detail modal** with specs and a test-drive request
- Sticky navigation, scroll reveals, keyboard escape, reduced-motion support,
  responsive down to 390 px

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static build in dist/
```
