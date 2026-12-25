// Rebuilds data.json from the raw Big Mac index of The Economist.
// Usage: node scripts/update-data.mjs [local-file.csv]
// For each country and year the latest edition of that year is taken.
import { readFileSync, writeFileSync } from "node:fs";

const SOURCE = "https://raw.githubusercontent.com/TheEconomist/big-mac-data/master/output-data/big-mac-raw-index.csv";

async function load(file) {
  if (file) return readFileSync(file, "utf8");
  const response = await fetch(SOURCE);
  if (!response.ok) throw new Error(`${SOURCE}: ${response.status}`);
  return response.text();
}

// The file has no quoted fields; stop if that ever changes
function parse(csv) {
  if (csv.includes('"')) throw new Error("quoted fields are not supported");
  const [head, ...lines] = csv.trim().split(/\r?\n/).map((line) => line.split(","));
  return lines.map((cells) => Object.fromEntries(head.map((key, i) => [key, cells[i]])));
}

const round = (value, digits) => Number(Number(value).toFixed(digits));

const rows = parse(await load(process.argv[2])).sort((a, b) => a.date.localeCompare(b.date));
const data = {};
for (const row of rows) {
  const year = row.date.slice(0, 4);
  data[year] ??= {};
  data[year][row.iso_a3] = {
    n: row.name,
    lp: round(row.local_price, 2),
    dp: round(row.dollar_price, 2),
    usd: round(Number(row.USD) * 100, 1),
    cc: row.currency_code,
  };
}
const years = Object.keys(data).sort();
writeFileSync(new URL("../data.json", import.meta.url), JSON.stringify({ years, data }));
console.log(`${years[0]}-${years.at(-1)}, ${Object.keys(data[years.at(-1)]).length} countries in the last year, last edition ${rows.at(-1).date}`);
