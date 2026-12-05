import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { Trans, useTranslation } from "react-i18next";

import { useIsTechDomain } from "@hooks/useIsTechDomain";
import { usePlatformUrlParam } from "@hooks/usePlatformUrlParam";
import { useCurrentRouteName } from "@hooks/useCurrentRouteName";
import { useRoute } from "@hooks/useRoute";
import { usePreviousRoute } from "@hooks/usePreviousRoute";

import { Button } from "@components/ui/button";
import { Separator } from "@components/ui/separator";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@components/ui/navigation-menu";
import { Badge } from "@components/ui/badge";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft02Icon,
  HelpCircleIcon,
  Search01Icon,
  XIcon,
} from "@hugeicons/core-free-icons";

const ThreeWeeks = 14 * 24 * 60 * 60 * 1000;

function KaoBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const userAgent = navigator.userAgent.toLowerCase();

    const isBot =
      /googlebot|googleother|google-inspectiontool|adsbot-google|mediapartners-google|feedfetcher-google|google-read-aloud|storebot-google|google-site-verification/i.test(
        userAgent,
      );

    if (isBot) {
      return;
    }

    const dismissedKey = "kaoDismissed";
    const dismissedAt = localStorage.getItem(dismissedKey);

    if (dismissedAt) {
      const dismissedDate = new Date(parseInt(dismissedAt, 10));
      const now = new Date();
      const threeWeeksLater = new Date(dismissedDate.getTime() + ThreeWeeks);

      if (now < threeWeeksLater) {
        return;
      }
    }

    setIsVisible(true);
  }, []);

  const handleDismiss = () => {
    localStorage.setItem("kaoDismissed", Date.now().toString());
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="relative flex items-center justify-between bg-red-300 px-4 py-3 text-center">
      <a
        href={"https://ke" + "epandr" + "oidop" + "en.org/"}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 hover:underline"
      >
        <Trans
          i18nKey="kao"
          components={{
            LearnMoreLink: (
              <span className="font-bold">
                {"https://kee" + "pand" + "roidop" + "en.org/"}
              </span>
            ),
          }}
        />
      </a>
      <button
        onClick={handleDismiss}
        className="ml-4 rounded p-1 transition-colors hover:bg-red-400"
        aria-label="Close"
      >
        <HugeiconsIcon icon={XIcon} className="h-4 w-4" />
      </button>
    </div>
  );
}

export function Header() {
  const { t } = useTranslation();

  const routes = useRoute();
  const currentRoute = useCurrentRouteName();

  const platforms = usePlatformUrlParam();
  const isTechView = useIsTechDomain();

  const hasPreviousRoute = !!usePreviousRoute();

  /* Show back button if not on home and if user has navigated */
  const showBackButton =
    !(currentRoute === "home" && !isTechView) && hasPreviousRoute;
  const showStartPageButton = !showBackButton && currentRoute !== "home";
  const homeRoute =
    currentRoute === "home"
      ? routes.home({ domain: undefined, platforms })
      : routes.home({ platforms });

  return (
    <div className="sticky top-0 left-0 z-10 bg-white">
      <KaoBanner />
      <header className="flex px-1 py-2 md:px-8 md:py-4">
        {showBackButton && (
          <Button variant="ghost" onClick={() => history.back()}>
            <HugeiconsIcon
              className="size-7"
              icon={ArrowLeft02Icon}
              strokeWidth={2}
              aria-label={t("nav.back")}
            />
          </Button>
        )}
        {showStartPageButton && (
          <Button asChild variant="ghost">
            <Link
              to={homeRoute}
              aria-label={t("nav.backToStart", "Back to start page")}
            >
              <HugeiconsIcon
                className="size-7"
                icon={ArrowLeft02Icon}
                strokeWidth={2}
              />
            </Link>
          </Button>
        )}
        <Button asChild variant="ghost" className="font-semibold">
          <Link to={homeRoute}>
            <img
              src="/assets/osm-apps-logo-small.png"
              alt=""
              className="mr-1 h-6 w-6"
            />{" "}
            {!isTechView ? (
              "OSM App Catalog"
            ) : (
              <>
                <span className="hidden md:inline">OSM App Catalog</span>
                <Badge className="bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                  Tech
                </Badge>
              </>
            )}
          </Link>
        </Button>

        <div className="grow" />

        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className={navigationMenuTriggerStyle()}
                data-active={currentRoute === "search"}
              >
                <Link
                  to={
                    !isTechView
                      ? routes.search({ platforms })
                      : routes.search({})
                  }
                >
                  <HugeiconsIcon
                    className="size-5 md:hidden"
                    icon={Search01Icon}
                    strokeWidth={2}
                    aria-label={t("nav.search")}
                  />{" "}
                  <span className="hidden md:inline">{t("nav.search")}</span>
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            {!isTechView ? (
              <NavigationMenuItem className="hidden md:inline">
                <NavigationMenuLink
                  asChild
                  className={
                    navigationMenuTriggerStyle() +
                    " hover:bg-purple-500/10! hover:text-purple-500"
                  }
                >
                  <Link to={routes.home({ domain: "tech" })}>
                    {t("nav.tech")}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ) : (
              <NavigationMenuItem>
                <NavigationMenuLink
                  asChild
                  className={
                    navigationMenuTriggerStyle() +
                    " bg-purple-500/10! text-purple-500 hover:bg-purple-500/20!"
                  }
                  data-active={true}
                >
                  <Link to={routes.home({ domain: undefined })}>
                    {t("nav.leaveTech")}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            )}
            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className={navigationMenuTriggerStyle()}
              >
                <a href={routes.docs.about()}>
                  <HugeiconsIcon
                    className="size-5 md:hidden"
                    icon={HelpCircleIcon}
                    aria-label={t("nav.about")}
                  />{" "}
                  <span className="hidden md:inline">{t("nav.about")}</span>
                </a>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </header>
      <Separator />
    </div>
  );
}
