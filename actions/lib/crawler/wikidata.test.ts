import assert from "node:assert/strict";
import test from "node:test";

import { AppQueries, transform } from "@actions/lib/crawler/wikidata";
import { print } from "@shared/lib/filters";

function wikidataResult(
  writableFormats: string,
  item = "Q1329181",
  itemLabel = "QGIS",
) {
  return {
    item: { value: `http://www.wikidata.org/entity/${item}` },
    itemLabel: { value: itemLabel },
    writableFormats: { value: writableFormats },
  };
}

test("Wikidata queries request writable file formats", () => {
  assert.ok(
    AppQueries.some((query) => query.includes("wdt:P1073")),
    "one crawler query should request Wikidata writable file format (P1073)",
  );
});

test("writable formats are exposed as renderer output formats", () => {
  const app = transform(
    wikidataResult("GeoJSON;Portable Network Graphics;SVG"),
  );

  assert.deepEqual(app.rendering?.rendererOutputFormats, [
    "GeoJSON",
    "Portable Network Graphics",
    "SVG",
  ]);
});

test("Wikidata PNG output qualifies Overpass Turbo for Print", () => {
  const app = transform(
    wikidataResult(
      "Portable Network Graphics;GPS Exchange Format;GeoJSON",
      "Q62057787",
      "Overpass Turbo",
    ),
  );

  assert.equal(print(app), true);
});

test("non-print writable formats remain metadata without qualifying for Print", () => {
  const app = transform(wikidataResult("GeoJSON;GPS Exchange Format"));

  assert.equal(print(app), false);
});
