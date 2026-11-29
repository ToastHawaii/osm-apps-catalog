import type { App } from "@shared/data/App";

export type DownloadAvailability =
  "web-only" | "store-only" | "combined" | "repository-only" | "unknown";

export function hasStoreDownload(app: App) {
  return Object.values(app.install).some(Boolean);
}

export function getDownloadAvailability(app: App): DownloadAvailability {
  const hasWebsite = Boolean(app.website);
  const hasStore = hasStoreDownload(app);

  if (hasWebsite && hasStore) {
    return "combined";
  }
  if (hasWebsite) {
    return "web-only";
  }
  if (hasStore) {
    return "store-only";
  }
  if (app.sourceCode) {
    return "repository-only";
  }

  return "unknown";
}

export function isWebApp(app: App) {
  return app.platform.includes("Web");
}
