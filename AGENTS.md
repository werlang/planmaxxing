# AGENTS.md

Guidance for AI coding agents working in this repository.

## What this is

A static dashboard that plots AI models by estimated monthly tasks per subscription plan (X) and Artificial Analysis Intelligence Index (Y). GitHub Pages serves the root of `main`, so a push to `main` is a deploy.

## Constraints

1. No dependencies, bundler or build step. Plain HTML, CSS and native ES modules.
2. All numbers live in `js/data.js`. Never invent one: give its source in `basis`, and mark estimates with `est: true` and `*est.`.
3. A plan that does not offer a model has a `null` multiplier, never `0`.
4. Keep paths relative. The site is served from `/planmaxxing/`.

## How it works

A click on an element with `data-action` runs the matching function in `js/actions.js`, which only changes `state`. `js/main.js` then saves the state and redraws. Render modules read the state and never change it.

- No inline `style` or `on*` attributes in the markup.
- Put pure logic in `scales.js`, `state.js` or `data.js`, where Node can test it without a DOM.
- `responsive.css` must load last.
- Provider colors are in both `css/base.css` and `js/data.js`; change them together.
- Saved state must pass through `sanitizeState()`. Change `STORAGE_KEY` if its shape changes incompatibly.
- After changing data or the chart, regenerate `assets/og-image.png` (steps in `assets/og-image.html`).

## Validation and commits

Run `npm test`, and check visual changes in a browser. Commit messages follow `.github/COMMIT-v2.md`.
