export const SMART_APP_BANNER_DISMISSED_KEY = "smart-app-banner:dismissed";

export interface SmartAppBannerApp {
  id: number;
  name: string;
  install: {
    appleStoreID?: string | undefined;
  };
}

export interface SmartAppBannerBrowser {
  userAgent: string;
  maxTouchPoints: number;
}

export type SmartAppBannerStorage = Pick<Storage, "getItem" | "setItem">;

export function isIosSmartAppBannerDevice({
  userAgent,
  maxTouchPoints,
}: SmartAppBannerBrowser) {
  if (/Android/i.test(userAgent)) {
    return false;
  }

  return (
    /iPhone|iPad|iPod/i.test(userAgent) ||
    (!/X11|Linux|Windows/i.test(userAgent) && maxTouchPoints > 0)
  );
}

export function isSmartAppBannerDismissed(
  storage: SmartAppBannerStorage | undefined,
) {
  if (!storage) {
    return false;
  }

  try {
    return storage.getItem(SMART_APP_BANNER_DISMISSED_KEY) === "1";
  } catch {
    return false;
  }
}

export function dismissSmartAppBanner(
  storage: SmartAppBannerStorage | undefined,
) {
  if (!storage) {
    return;
  }

  try {
    storage.setItem(SMART_APP_BANNER_DISMISSED_KEY, "1");
  } catch {
    // Storage can be unavailable in privacy-restricted browser contexts.
  }
}

export function getSmartAppBannerModel(
  app: SmartAppBannerApp,
  browser: SmartAppBannerBrowser,
  dismissed: boolean,
) {
  const appleStoreID = app.install.appleStoreID;

  if (dismissed || !appleStoreID || !isIosSmartAppBannerDevice(browser)) {
    return undefined;
  }

  return {
    appId: app.id,
    appName: app.name,
    appleStoreID,
  };
}
