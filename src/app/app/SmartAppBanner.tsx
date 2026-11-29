import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";

import { AppLogo } from "@components/common/AppLogo";
import { ExternalLink } from "@components/common/ExternalLink";
import { Button } from "@components/ui/button";
import { App } from "@shared/data/App";
import { getAppleAppStore } from "@shared/utils/links/getAppleAppStore";
import { plainText } from "@shared/utils/plainText";

import {
  dismissSmartAppBanner,
  getSmartAppBannerModel,
  isSmartAppBannerDismissed,
  type SmartAppBannerStorage,
} from "./smartAppBannerState";

function getSessionStorage(): SmartAppBannerStorage | undefined {
  try {
    return window.sessionStorage;
  } catch {
    return undefined;
  }
}

export function SmartAppBanner({ app }: { app: App }) {
  const { t } = useTranslation();
  const storage = getSessionStorage();
  const [dismissed, setDismissed] = useState(() =>
    isSmartAppBannerDismissed(storage),
  );
  const model = getSmartAppBannerModel(
    app,
    {
      userAgent: window.navigator.userAgent,
      maxTouchPoints: window.navigator.maxTouchPoints,
    },
    dismissed,
  );

  if (!model) {
    return null;
  }

  const appStoreUrl = getAppleAppStore(model.appleStoreID);
  if (!appStoreUrl) {
    return null;
  }

  const author = app.author ? plainText(app.author) : "";

  const close = () => {
    dismissSmartAppBanner(storage);
    setDismissed(true);
  };

  return (
    <aside
      data-smart-app-banner
      data-app-id={model.appId}
      aria-label={`${model.appName} – ${t("app.install.appleStore")}`}
      className="border-b bg-card text-card-foreground shadow-sm"
    >
      <div className="mx-auto flex max-w-3xl items-center gap-3 px-3 py-2 sm:px-4">
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          onClick={close}
          aria-label={t("close")}
        >
          <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />
        </Button>

        <div className="size-12 shrink-0 place-items-center content-center">
          <AppLogo app={app} loadOnInit />
        </div>

        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-sm font-semibold">{model.appName}</p>
          <p className="truncate text-xs text-muted-foreground">
            {author || t("app.install.appleStore")}
          </p>
        </div>

        <Button size="sm" asChild>
          <ExternalLink
            href={appStoreUrl}
            className="no-underline hover:no-underline"
            data-goatcounter-click="/app/smart-banner"
            data-goatcounter-title="Opens the iOS app from the smart app banner."
            data-goatcounter-referrer="https://osm-apps.org/"
          >
            {t("app.install.appleStore")}
          </ExternalLink>
        </Button>
      </div>
    </aside>
  );
}
