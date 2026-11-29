import assert from "node:assert/strict";
import test from "node:test";

import {
  dismissSmartAppBanner,
  getSmartAppBannerModel,
  isIosSmartAppBannerDevice,
  isSmartAppBannerDismissed,
  SMART_APP_BANNER_DISMISSED_KEY,
} from "../src/app/app/smartAppBannerState.ts";

const iphone = {
  userAgent:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1",
  maxTouchPoints: 5,
};

const android = {
  userAgent:
    "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/130.0 Mobile Safari/537.36",
  maxTouchPoints: 5,
};

function app(id: number, appleStoreID?: string) {
  return {
    id,
    name: `App ${id}`,
    install: { appleStoreID },
  };
}

test("targets iOS, including iPadOS desktop user agents, without targeting Android", () => {
  assert.equal(isIosSmartAppBannerDevice(iphone), true);
  assert.equal(
    isIosSmartAppBannerDevice({
      userAgent:
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15",
      maxTouchPoints: 5,
    }),
    true,
  );
  assert.equal(isIosSmartAppBannerDevice(android), false);
});

test("SPA navigation updates the banner to the current app and hides it when no iOS app exists", () => {
  assert.deepEqual(getSmartAppBannerModel(app(1, "111"), iphone, false), {
    appId: 1,
    appName: "App 1",
    appleStoreID: "111",
  });
  assert.deepEqual(getSmartAppBannerModel(app(2, "222"), iphone, false), {
    appId: 2,
    appName: "App 2",
    appleStoreID: "222",
  });
  assert.equal(getSmartAppBannerModel(app(3), iphone, false), undefined);
  assert.equal(
    getSmartAppBannerModel(app(4, "444"), android, false),
    undefined,
  );
});

test("closing persists dismissal for later SPA app routes in the same session", () => {
  const values = new Map<string, string>();
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
  };

  assert.equal(isSmartAppBannerDismissed(storage), false);
  assert.notEqual(
    getSmartAppBannerModel(app(1, "111"), iphone, false),
    undefined,
  );

  dismissSmartAppBanner(storage);

  assert.equal(values.get(SMART_APP_BANNER_DISMISSED_KEY), "1");
  assert.equal(isSmartAppBannerDismissed(storage), true);
  assert.equal(getSmartAppBannerModel(app(2, "222"), iphone, true), undefined);
});

test("storage restrictions do not prevent the banner from rendering or closing", () => {
  const blockedStorage = {
    getItem() {
      throw new DOMException("Blocked", "SecurityError");
    },
    setItem() {
      throw new DOMException("Blocked", "SecurityError");
    },
  };

  assert.equal(isSmartAppBannerDismissed(undefined), false);
  assert.equal(isSmartAppBannerDismissed(blockedStorage), false);
  assert.doesNotThrow(() => dismissSmartAppBanner(undefined));
  assert.doesNotThrow(() => dismissSmartAppBanner(blockedStorage));
});
