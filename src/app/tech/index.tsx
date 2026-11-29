import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";

import { App } from "@shared/data/App";
import { categories as categoryList } from "./categories";

import { Category } from "@components/common/Category";
import { Spotlight } from "@components/common/Spotlight";

const osmResources = [
  { name: "LearnOSM", url: "https://learnosm.org/" },
  { name: "Switch2OSM", url: "https://switch2osm.org/" },
  { name: "Use OSM", url: "https://useosm.org/" },
  { name: "Welcome to OpenStreetMap", url: "https://welcome.openstreetmap.org/" },
  { name: "WeeklyOSM", url: "https://weeklyosm.eu/" },
];

export function Tech({ apps }: { apps: App[] }) {
  const { t } = useTranslation();

  const { categories } = useMemo(() => {
    apps = apps.slice();

    const categories = categoryList(t, apps).map((c) => ({
      ...c,
      apps: [] as App[],
    }));

    // Add apps to categories so that the highest-scored apps are seen first
    let row = 0;
    let col = 0;
    const maxNumberOfAppsPerCategory = 6;
    while (col < maxNumberOfAppsPerCategory + categories.length - 1) {
      if (row >= categories.length) {
        row = 0;
        col++;
        continue;
      }

      const category = categories[row];

      if (category.apps.length >= maxNumberOfAppsPerCategory) {
        row++;
        continue;
      }

      const index = category.nextIndex();
      if (index === -1) {
        row++;
        continue;
      }

      category.apps.push(...apps.splice(index, 1));

      if (row >= col) {
        row = 0;
        col++;
      } else {
        row++;
      }
    }

    return { categories };
  }, [apps]);

  return (
    <>
      <title>{`OSM Apps Catalog - Tech`}</title>
      <meta
        name="description"
        content="There isn't just one, there are thousands."
      />
      <main className="mx-auto max-w-7xl">
        <div id="list">
          <Spotlight
            firstPanel={{
              color: "oklch(0.98 0.01 308.49)",
              title: t("techView.introductionPanel.title"),
              description: t("techView.introductionPanel.description"),
              img: (
                <img
                  src="/assets/osm-apps-logo-big.png"
                  alt="OSM Apps Catalog logo"
                  className="w-45 lg:-my-6 lg:w-54"
                />
              ),
            }}
            apps={[]}
          />
          {categories
            .filter((category) => category.apps.length > 0)
            .map((category) => (
              <Category
                key={category.id}
                id={category.id}
                name={category.name()}
                apps={category.apps}
              />
            ))}
        </div>
        <section
          aria-labelledby="osm-data-resources-title"
          className="mx-3 my-10 rounded-2xl border border-border bg-card p-6 md:mx-16 md:p-8"
        >
          <h2
            id="osm-data-resources-title"
            className="text-2xl font-semibold text-foreground"
          >
            {t("techView.dataResources.title")}
          </h2>
          <p className="mt-2 text-muted-foreground">
            {t("techView.dataResources.description")}
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {osmResources.map(({ name, url }) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-border bg-background px-4 py-3 font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {name}
                  <span className="sr-only">
                    {" "}
                    {t("techView.dataResources.opensNewTab")}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
