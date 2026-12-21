# planmaxxing

**How many tasks a month does your AI plan really buy?** This dashboard plots AI models by how many tasks a $20, $100 or $200 subscription covers against how smart they score.

**Live site: [werlang.github.io/planmaxxing](https://werlang.github.io/planmaxxing/)**

[![Chart of AI models by estimated tasks per month and Intelligence Index](assets/og-image.png)](https://werlang.github.io/planmaxxing/)

## Reading the chart

- **Right is more tasks** per month on the selected plan.
- **Higher is smarter**, by the Artificial Analysis Intelligence Index.
- **Solid lines** join the effort levels of one model.
- **The dotted line is the Pareto frontier**, off by default: no other visible model gives both more tasks and more intelligence.

```
tasks per month = plan price × subsidy multiplier ÷ API cost per task
```

The subsidy multiplier is how many dollars of API usage one dollar of subscription gets you.

The page opens with one flagship per provider (Claude Opus 5.6, Gemini 4 Neon, GPT-6.3 Astra and DeepSeek V4.1 Flash) at every effort level. Turn on the other models below the chart.

## Data

The numbers are a fixed snapshot in [`js/data.js`](js/data.js); the page fetches nothing live. Scores and costs per task are attributed to Artificial Analysis, and multipliers mostly to SemiAnalysis. Multipliers marked `*est.` are estimates derived from another model by the same provider. Treat the results as estimates, not plan guarantees.

This project is not affiliated with Artificial Analysis, SemiAnalysis or any model provider.

## Run it

No dependencies and no build step. The scripts are ES modules, so the page needs a local server:

```
npm start      # http://localhost:8000
npm test       # needs Node 22 or newer
```

## Files

| Path | Purpose |
| ---- | ------- |
| `index.html` | Page markup |
| `css/` | One stylesheet per page area; `base.css` holds the design tokens |
| `js/data.js` | Models, plans and multipliers |
| `js/state.js`, `js/storage.js` | Preferences and how they are saved |
| `js/scales.js` | Ticks, axis scales and Pareto frontier |
| `js/chart.js`, `js/tooltip.js` | SVG chart |
| `js/controls.js`, `js/filters.js`, `js/tables.js` | Rest of the interface |
| `js/actions.js`, `js/main.js` | Click handling and startup |
| `assets/` | Favicon and share image |
| `tests/` | Tests on Node's built-in runner |

See also [Model Value Map](https://github.com/werlang/model-value-map), which compares models by API price.

## License

[MIT](LICENSE)
