import { chain } from "lodash";
import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useSearchParams } from "react-router";

import { Toggle } from "@components/ui/toggle";
import { useAppsData } from "@hooks/useAppsData";
import { useCurrentRoute } from "@hooks/useCurrentRoute";
import { usePlatformUrlParam } from "@hooks/usePlatformUrlParam";
import { upperCase } from "@shared/utils/string";
import { useGoatCounterEvents } from "@hooks/useGoatCounterEvents";
import { getUserOS } from "@lib/utils/getUserOS";

export function Filters() {
  const { t } = useTranslation();
  useGoatCounterEvents();
  const navigate = useNavigate();
  const currentRoute = useCurrentRoute();
  const [searchParams] = useSearchParams();

  const { apps } = useAppsData();

  const [showMorePlatforms, setShowMorePlatforms] = useState(false);

  const platforms = usePlatformUrlParam();
  const platformsUp = upperCase(platforms);
  const showMobileHint =
    ["WINDOWS", "MACOS", "LINUX"].includes(getUserOS()?.toUpperCase() ?? "") &&
    !platformsUp.includes("ANDROID") &&
    !platformsUp.includes("IOS");

  const includeMobilePlatform = (platform: "Android" | "iOS") => {
    navigate(
      currentRoute({
        category: searchParams.get("category") || undefined,
        platforms: [...platforms, platform],
      }),
    );
  };

  const mainPlatforms: [Uppercase<string>, () => string][] = [
    ["WEB", () => "Web"],
    ["ANDROID", () => "Android"],
    ["IOS", () => "iOS"],
    ["LINUX", () => "Linux"],
    ["MACOS", () => "MacOS"],
    ["WINDOWS", () => "Windows"],
  ];

  const secondPlatforms = useMemo(() => {
    return (
      chain(apps)
        // based on app meta data
        .flatMap((app) => app.platform)

        // show them with most apps
        .groupBy((p) => p)
        .sortBy((p) => p.length)
        .reverse()

        // show max 20 platforms (main + second = 20)
        .take(20)

        // exclude the main platforms
        .map(
          (p) => [p[0].toUpperCase() as Uppercase<string>, () => p[0]] as const,
        )
        .filter((p) => !mainPlatforms.find((mp) => mp[0] === p[0]))

        // sort by alphabet
        .sortBy((p) => p)
        .value()
    );
  }, [apps]);

  const shownPlatforms = !showMorePlatforms
    ? [
        ...mainPlatforms,
        ...secondPlatforms.filter((p) => platformsUp.find((cp) => cp === p[0])),
      ]
    : [...mainPlatforms, ...secondPlatforms];

  return (
    <>
      <div className="mx-5 flex scroll-fade-x items-center gap-2 overflow-y-auto py-3 md:mx-18">
        {shownPlatforms.map((platform) => (
          <Toggle
            className="flex-none"
            key={platform[0]}
            size="sm"
            variant="primary"
            pressed={platformsUp.includes(platform[0])}
            onPressedChange={(pressed) => {
              if (!pressed) {
                navigate(
                  currentRoute({
                    category: searchParams.get("category") || undefined,
                    platforms: platforms.filter(
                      (p) => p.toUpperCase() !== platform[0],
                    ),
                  }),
                );
              } else {
                navigate(
                  currentRoute({
                    category: searchParams.get("category") || undefined,
                    platforms: [...platforms, platform[1]()],
                  }),
                );
              }
            }}
          >
            {platform[1]()}
          </Toggle>
        ))}

        {!showMorePlatforms && (
          <Toggle
            className="flex-none"
            size="sm"
            variant="primary"
            onPressedChange={() => setShowMorePlatforms(true)}

            data-goatcounter-click="/?showMorePlatforms=1"
            data-goatcounter-title='Click on "show more platforms"'
            data-goatcounter-referrer="https://osm-apps.org/"
          >
            {t("filters.morePlatforms")}
          </Toggle>
        )}
      </div>
      {showMobileHint && (
        <aside
          aria-label={t("filters.mobileHint.title")}
          className="mx-5 mb-3 hidden items-center gap-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950 md:mx-18 md:flex"
        >
          <p className="grow">{t("filters.mobileHint.title")}</p>
          {(["Android", "iOS"] as const).map((platform) => (
            <button
              key={platform}
              type="button"
              className="rounded-lg border border-amber-400 bg-white px-3 py-1.5 font-medium hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
              onClick={() => includeMobilePlatform(platform)}
            >
              {platform}
            </button>
          ))}
        </aside>
      )}
    </>
  );
}
