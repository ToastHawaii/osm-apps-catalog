import { DownloadButton } from "@app/app/download/DownloadButton";
import { hasStoreDownload, isWebApp } from "@app/app/download/availability";
import {
  CopyleftIcon,
  Diamond02Icon,
  PlayStoreIcon,
  ShoppingBag01Icon,
  AmazonIcon,
  AppStoreIcon,
  MicrosoftIcon,
  StarAward02Icon,
  SourceCodeSquareIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { getUserOS } from "@lib/utils/getUserOS";
import { App } from "@shared/data/App";
import { getAppleAppStore } from "@shared/utils/links/getAppleAppStore";
import { getAsin } from "@shared/utils/links/getAsin";
import { getFDroid } from "@shared/utils/links/getFDroid";
import { getGooglePlay } from "@shared/utils/links/getGooglePlay";
import { getHuaweiAppGallery } from "@shared/utils/links/getHuaweiAppGallery";
import { getMicrosoftStore } from "@shared/utils/links/getMicrosoftStore";
import { ReactJoin } from "@shared/utils/ReactJoin";
import { getHostIcon } from "@shared/utils/url";
import React from "react";
import { useTranslation, Trans } from "react-i18next";

function getUsersPlatformFirst(
  appPlatforms: string[],
  userPlatforms: string[],
) {
  return ReactJoin([
    ...appPlatforms
      .filter((p) => userPlatforms.includes(p))
      .map((p) => <strong key={p}>{p}</strong>),
    ...appPlatforms.filter((p) => !userPlatforms.includes(p)),
  ]);
}

export function DownloadSlide({
  app,
  onDownloadClick,
}: {
  app: App;
  onDownloadClick?: () => void;
}) {
  const { t } = useTranslation();

  const userOS = ["Web", getUserOS()].filter((p) => p) as string[];
  const userOSLowerCase = userOS.map((p) => p.toLowerCase());

  const links = {
    android: [
      {
        key: "f-droid",
        icon: CopyleftIcon,
        label: t("app.install.fDroid"),
        href: getFDroid(app.install.fDroidID),
      },
      {
        key: "obtainium",
        icon: Diamond02Icon,
        iconClassName: "rotate-315",
        label: t("app.install.obtainium"),
        href: app.install.obtainiumLink,
      },
      {
        key: "google-play",
        icon: PlayStoreIcon,
        label: t("app.install.googlePlay"),
        href: getGooglePlay(app.install.googlePlayID),
      },
      {
        key: "huawei-app-gallery",
        icon: ShoppingBag01Icon,
        label: t("app.install.huaweiAppGallery"),
        href: getHuaweiAppGallery(app.install.huaweiAppGalleryID),
      },
      {
        key: "asin",
        icon: AmazonIcon,
        label: t("app.install.asin"),
        href: getAsin(app.install.asin),
      },
    ],
    ios: [
      {
        key: "apple-store",
        icon: AppStoreIcon,
        label: t("app.install.appleStore"),
        href: getAppleAppStore(app.install.appleStoreID),
      },
    ],
    macos: [
      {
        key: "mac-app-store",
        icon: AppStoreIcon,
        label: t("app.install.appleStore"),
        href: getAppleAppStore(app.install.macAppStoreID),
      },
    ],
    windows: [
      {
        key: "microsoft-store",
        icon: MicrosoftIcon,
        label: t("app.install.microsoftApp"),
        href: getMicrosoftStore(app.install.microsoftAppID),
      },
    ],
  };
  type Platform = keyof typeof links;
  for (const platform in links) {
    links[platform as Platform] = links[platform as Platform].filter(
      (link) => link.href,
    );
  }

  const platformWithLinks = Object.keys(links) as Platform[];

  function getLinks(
    platform: Platform,
    variant: "default" | "outline" = "default",
  ) {
    return links[platform].map((link) => (
      <DownloadButton
        app={app}
        {...link}
        label={t("app.download.action.downloadFrom", {
          store: link.label,
        })}
        key={link.key}
        variant={variant}
        onClick={onDownloadClick}
      />
    ));
  }

  return (
    <>
      {app.website && (
        <>
          <div className="mt-6 mb-2">
            {isWebApp(app) ? (
              <Trans
                i18nKey="app.download.visitWebApp"
                values={{
                  app: app.name,
                }}
                components={{
                  strong: <strong />,
                }}
              />
            ) : (
              <Trans
                i18nKey="app.download.visitWebsite"
                values={{
                  app: app.name,
                }}
                components={{
                  platforms: <>{getUsersPlatformFirst(app.platform, userOS)}</>,
                }}
              />
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <DownloadButton
              app={app}
              label={t(
                isWebApp(app)
                  ? "app.download.action.openWebApp"
                  : "app.download.action.visitWebsite",
              )}
              href={app.website}
              onClick={onDownloadClick}
            />
          </div>
        </>
      )}

      {platformWithLinks
        .filter((p) => userOSLowerCase.includes(p) && links[p].length > 0)
        .map((platform) => (
          <>
            <h3 className="mt-6 mb-2 font-semibold">
              {t(`app.download.${platform}`)}{" "}
              <span className="text-green-500">
                <HugeiconsIcon
                  icon={StarAward02Icon}
                  className="inline-block"
                  strokeWidth={2}
                />
                {t("app.download.forYourDevice")}
              </span>
            </h3>
            <div className="flex flex-wrap gap-2">{getLinks(platform)}</div>
          </>
        ))}

      {platformWithLinks
        .filter((p) => !userOSLowerCase.includes(p) && links[p].length > 0)
        .map((platform) => (
          <>
            <h3 className="mt-6 mb-2 font-semibold">
              {t(`app.download.${platform}`)}
            </h3>
            <div className="flex flex-wrap gap-2">
              {getLinks(platform, "outline")}
            </div>
          </>
        ))}

      {!app.website && !hasStoreDownload(app) && !!app.sourceCode && (
        <>
          <div className="mt-6 mb-2">
            {app.platform.length > 0 ? (
              <Trans
                i18nKey="app.download.fromCodeRepository"
                values={{
                  app: app.name,
                }}
                components={{
                  platforms: <>{getUsersPlatformFirst(app.platform, userOS)}</>,
                }}
              />
            ) : (
              <Trans
                i18nKey="app.download.fromCodeRepositoryWithoutPlatform"
                values={{
                  app: app.name,
                }}
              />
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <DownloadButton
              app={app}
              icon={getHostIcon(app.sourceCode, SourceCodeSquareIcon)}
              label={t("app.download.action.viewSource")}
              href={app.sourceCode}
              onClick={onDownloadClick}
            />
          </div>
        </>
      )}
    </>
  );
}
