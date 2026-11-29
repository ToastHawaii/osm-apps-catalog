import { Footer } from "@components/layout/Footer";
import { Header } from "@components/layout/Header";
import { Button } from "@components/ui/button";
import { ThemeProvider } from "@components/ThemeProvider";
import { AppStateProvider } from "@hooks/useAppsData";
import { AppsFundingStateProvider } from "@hooks/useAppsFundingData";
import React, { useEffect, useLayoutEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Outlet, useLocation, useSearchParams } from "react-router";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUp01Icon } from "@hugeicons/core-free-icons";

export function ScrollRestoration() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const [scrollState, setScrollState] = useState({ left: 0, top: 0 });

  useEffect(() => {
    const scrollContainer = document.getElementById("content");
    if (!scrollContainer) return;

    // on history back (or forward) scroll to last position before navigated
    const saved = sessionStorage.getItem(`scroll:${location.key}`);
    const { left = 0, top = 0 } = saved ? JSON.parse(saved) : {};

    let lastChangeTime = performance.now();
    let lastTop = scrollContainer.scrollTop;
    let lastLeft = scrollContainer.scrollLeft;

    // sometimes it need multiple tries because of lazy loading
    const tryScroll = () => {
      scrollContainer.scrollTo({ left, top, behavior: "instant" });

      const currentTop = scrollContainer.scrollTop;
      const currentLeft = scrollContainer.scrollLeft;

      const scrolled = currentTop === top && currentLeft === left;

      const positionChanged = currentTop > lastTop || currentLeft > lastLeft;

      if (positionChanged) {
        lastChangeTime = performance.now();
        lastTop = currentTop;
        lastLeft = currentLeft;
      }

      const timeSinceLastChange = performance.now() - lastChangeTime;

      if (
        !scrolled &&
        /* if no position change after 1 sec, maybe something is wrong... better stop trying */
        timeSinceLastChange < 1000
      ) {
        requestAnimationFrame(tryScroll);
      }
    };

    tryScroll();
  }, [location]);

  useLayoutEffect(() => {
    const scrollContainer = document.getElementById("content");

    if (!scrollContainer) {
      return;
    }

    // after scroll: save current position for browser history changes
    const handleScroll = () => {
      setScrollState({
        top: scrollContainer.scrollTop,
        left: scrollContainer.scrollLeft,
      });
    };
    scrollContainer.addEventListener("scroll", handleScroll);

    return () => {
      scrollContainer.removeEventListener("scroll", handleScroll);
    };
  }, [searchParams]);

  useEffect(() => {
    return () => {
      const scrollContainer = document.getElementById("content");
      if (!scrollContainer) return;

      // runs BEFORE navigation (cleanup of previous render)
      sessionStorage.setItem(
        `scroll:${location.key}`,
        JSON.stringify(scrollState),
      );
    };
  }, [location, scrollState]);

  if (scrollState.top <= 300) return null;

  const backToTop = () => {
    document.getElementById("content")?.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <Button
      type="button"
      size="icon-lg"
      variant="outline"
      onClick={backToTop}
      className="fixed end-4 bottom-4 z-40 size-11 bg-background shadow-lg md:end-6 md:bottom-6"
      aria-label={t("nav.backToTop")}
      title={t("nav.backToTop")}
    >
      <HugeiconsIcon icon={ArrowUp01Icon} strokeWidth={2} />
    </Button>
  );
}

export default function Layout() {
  const { i18n } = useTranslation();

  document.documentElement.lang = i18n.resolvedLanguage || "en";

  return (
    <ThemeProvider>
      <AppStateProvider>
        <AppsFundingStateProvider>
          <ScrollRestoration />
          <div id="content" className="flex flex-col">
            <Header />
            <div className="grow">
              <Outlet />
            </div>
            <div className="mt-5">
              <Footer />
            </div>
          </div>
        </AppsFundingStateProvider>
      </AppStateProvider>
    </ThemeProvider>
  );
}
