import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";

import { App } from "@shared/data/App";
import { some } from "@shared/utils/array";
import { categories as homeCategories } from "@app/home/categories";
import { categories as techCategories } from "@app/tech/categories";
import { Filters } from "@app/Filters";
import { usePlatformUrlParam } from "@hooks/usePlatformUrlParam";
import { PagedList } from "@app/ui/PagedList";
import { AppCompact } from "@components/common/AppCompact";
import { Button } from "@components/ui/button";
import { clearRecentlyViewed } from "@lib/recentlyViewed";
import { upperCase } from "@shared/utils/string";
import { NotFound } from "@app/notFound";
import { useRoute } from "@hooks/useRoute";
import { useNavigate } from "react-router";

export function Category({ apps, id }: { apps: App[]; id: string }) {
  const { t, i18n } = useTranslation();
  const { home } = useRoute();
  const navigate = useNavigate();

  const platforms = upperCase(usePlatformUrlParam());

  const { category, techView } = useMemo(() => {
    let filteredApps = apps.slice();
    const appsCopy = apps.slice();
    if (platforms.length > 0) {
      filteredApps = filteredApps.filter((a) =>
        some(a.cache.platform, platforms),
      );
    }

    let techView = false;
    let category = homeCategories(t, filteredApps, i18n).find(
      (c) => c.id === id,
    );

    if (!category) {
      category = techCategories(t, appsCopy).find((c) => c.id === id);
      techView = true;
    }

    if (!category) {
      return {};
    }

    const categoryApps = [];
    if ("getAll" in category && category.getAll) {
      categoryApps.push(...category.getAll());
    } else {
      let index = category.nextIndex();
      while (index !== -1) {
        categoryApps.push(
          ...(!techView ? filteredApps : appsCopy).splice(index, 1),
        );
        index = category.nextIndex();
      }
    }
    return {
      category: {
        ...category,
        apps: categoryApps.map((app) => ({ key: app.id, app })),
      },
      techView,
    };
  }, [apps.length, platforms.join(",")]);

  function handleClearHistory() {
    clearRecentlyViewed();
    navigate(home());
  }

  if (!category) {
    return <NotFound />;
  }

  return (
    <>
      <title>{`${category.name()} – OSM Apps Catalog`}</title>
      {category.description && (
        <meta
          name="description"
          content={category.description(category.apps.length)}
        />
      )}
      <main className="mx-auto max-w-7xl">
        {!techView && <Filters />}

        <div id="list">
          <div className="flex items-end justify-between gap-4 px-8 pt-3 md:px-18">
            <div>
              <h2 className="text-left text-2xl font-semibold">
                {category.name()}
              </h2>
              {category.description && (
                <p className="text-sm text-muted-foreground">
                  {category.description(category.apps.length)}
                </p>
              )}
            </div>
            {id === "recentlyViewed" && (
              <Button
                variant="outline"
                size="xs"
                className="-me-2 text-sm"
                onClick={handleClearHistory}
              >
                {t("category.recentlyViewed.clear")}
              </Button>
            )}
          </div>
          <div className="grid auto-rows-fr gap-x-4 gap-y-2 px-6 md:grid-cols-2 md:px-16 lg:grid-cols-3">
            <PagedList
              items={category.apps}
              Template={({ app }) => (
                <AppCompact
                  app={app}
                  score
                  tags
                  tagsReorganization={category.tagsReorganization}
                />
              )}
            />
          </div>
        </div>
      </main>
    </>
  );
}
