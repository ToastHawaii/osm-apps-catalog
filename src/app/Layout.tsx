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

  return null;
}

export function ScrollToTopButton() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const scrollContainer = document.getElementById("content");
    if (!scrollContainer) return;

    const handleScroll = () => {
      setVisible(scrollContainer.scrollTop > window.innerHeight);
    };

    handleScroll();
    scrollContainer.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      scrollContainer.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const backToTop = () => {
    document.getElementById("content")?.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <div className="pointer-events-none sticky bottom-4 z-40 -mb-11 flex h-11 justify-end pr-4 md:bottom-6 md:pr-6">
      <Button
        type="button"
        size="icon-lg"
        variant="outline"
        onClick={backToTop}
        aria-label={t("nav.backToTop")}
        title={t("nav.backToTop")}
        className={`pointer-events-auto size-11 bg-background shadow-lg transition-all duration-300 ease-out motion-reduce:transition-none ${
          visible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
        }`}
      >
        <HugeiconsIcon icon={ArrowUp01Icon} strokeWidth={2} />
      </Button>
    </div>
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
            <ScrollToTopButton />
            <div className="mt-5">
              <Footer />
            </div>
          </div>
        </AppsFundingStateProvider>
      </AppStateProvider>
    </ThemeProvider>
  );
}
