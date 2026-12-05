import { getLastMod } from "@actions/lib/getLastMod";
import { isLikelyLogo } from "@lib/utils/isLikelyLogo";
import { App } from "@shared/data/App";
import { library } from "@shared/lib/filters";
import { chain } from "lodash";

// id of the "OSM Apps Catalog" entry itself (hash of its website osm-apps.org)
const OsmAppsCatalogId = 1039438333;

export function enrichSpotlight(apps: App[], knownApps: App[]) {
  const now = new Date().toISOString();
  const lastWeek = new Date(
    new Date().valueOf() - 1000 * 60 * 60 * 24 * 7,
  ).toISOString();

  for (const app of apps) {
    const knownApp = knownApps.find((k) => k.id === app.id);
    if (!knownApp) {
      app.lastSpotlight = "0000-00-00T00:00:00Z";
    } else {
      app.lastSpotlight = knownApp.lastSpotlight || "0000-00-00T00:00:00Z";
    }
  }

  // Find all libre software that has changed in the last week with having some props needed for spotlight
  // and show those that have not been displayed for the longest time, collect per platform
  const filteredApps = chain(apps)
    .filter(
      (a) =>
        getLastMod(a.source[0]) > lastWeek &&
        !!a.name &&
        !!(a.subtitle || a.description) &&
        // has a logo
        (a.logos.length > 0 || a.images.some(isLikelyLogo)) &&
        // has a screenshot
        a.images.some((i) => !isLikelyLogo(i)) &&
        !!a.libre &&
        !a.unmaintained &&
        // exclude the OSM Apps Catalog itself and libraries
        !library(a) &&
        a.id !== OsmAppsCatalogId,
    )
    .sortBy((a) => a.lastSpotlight)
    .value();

  const spotlightedApps = chain(filteredApps)
    .filter((a) => a.platform.some((p) => p.toUpperCase() === "WEB"))
    .take(2)
    .value();

  // find apps for every main category
  ["ANDROID", "IOS", "LINUX", "MACOS", "WINDOWS"].forEach((platform) => {
    spotlightedApps.push(
      ...chain(filteredApps)
        .filter(
          (a) =>
            !spotlightedApps.includes(a) &&
            a.platform.some((p) => p.toUpperCase() === platform),
        )
        .take(2)
        .value(),
    );
  });

  for (const app of spotlightedApps) {
    app.lastSpotlight = now;
  }
}
