# Big Mac Index Explorer

A world map that shows how much a currency is over- or undervalued against the US dollar, measured by the price of a Big Mac. Pick a year from 2000 to 2026, click a country for its trend, or sort the table.

Live: https://big-mac.kasidit-wans.com

Built in March 2026 as a single static page (first version generated with Perplexity Computer), D3 and TopoJSON from a CDN, no build step.

## Run

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

Opening `index.html` as a file does not work, the browser blocks loading `data.json` that way.

## Test

```bash
node --test
```

The tests check that every country in the data can be found on the map and that all rows are complete.

## Data

[The Economist, Big Mac index](https://github.com/TheEconomist/big-mac-data), raw index, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changed here: only the last edition of each year per country, rounded values. Last edition included: July 2026.

```bash
node scripts/update-data.mjs   # fetches the current file and rewrites data.json
```

Good to know:

- The raw index compares prices only; it is not adjusted for income.
- Euro area countries share one value.
- Hong Kong, Singapore and Bahrain are too small for the map used here and appear only in the table.

## Publish

GitHub Pages serves the `main` branch; every push is published.
