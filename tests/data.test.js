const test = require("node:test");
const assert = require("node:assert/strict");
const { isoFromId, EURO_ISOS, NUMERIC_TO_ISO } = require("../country-codes.js");
const { years, data } = require("../data.json");

test("map ids with leading zeros find their country", () => {
  const ids = { "032": "ARG", "036": "AUS", "040": "AUT", "056": "BEL", "076": "BRA", "031": "AZE", "840": "USA" };
  for (const [id, iso] of Object.entries(ids)) assert.equal(isoFromId(id), iso);
});

test("shapes without a code have no country", () => {
  assert.equal(isoFromId(undefined), null);
  assert.equal(isoFromId("999"), null);
});

test("every country in the data can be found on the map", () => {
  const known = new Set(Object.values(NUMERIC_TO_ISO));
  for (const year of years) {
    for (const iso of Object.keys(data[year])) {
      if (iso !== "EUZ") assert.ok(known.has(iso), `${iso} (${year}) has no numeric code`);
    }
  }
  for (const iso of EURO_ISOS) assert.ok(known.has(iso), iso);
});

test("every row is complete", () => {
  for (const year of years) {
    for (const [iso, row] of Object.entries(data[year])) {
      assert.ok(row.n && row.cc, `${iso} ${year}: name or currency missing`);
      for (const key of ["lp", "dp", "usd"]) assert.ok(Number.isFinite(row[key]), `${iso} ${year}: ${key}`);
    }
  }
});
