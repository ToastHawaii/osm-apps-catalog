import React from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@components/ui/button";

const resources = [
  { name: "LearnOSM.org", url: "https://learnosm.org/" },
  { name: "Switch2OSM.org", url: "https://switch2osm.org/" },
  { name: "UseOSM.org", url: "https://useosm.org/" },
  {
    name: "welcome.openstreetmap.org",
    url: "https://welcome.openstreetmap.org/",
  },
];

export function NewToOsm() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="new-to-osm-title"
      className="my-10 w-full px-5 md:px-18"
    >
      <h2 id="new-to-osm-title" className="text-lg font-semibold sm:text-2xl">
        {t("newToOsm.title")}
      </h2>
      <p className="mt-1 text-sm text-muted-foreground sm:text-base">
        {t("newToOsm.description")}
      </p>

      <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {resources.map((resource) => (
          <li key={resource.url}>
            <Button
              variant="outline"
              className="w-full justify-between"
              asChild
            >
              <a href={resource.url} target="_blank" rel="noopener noreferrer">
                {resource.name}
              </a>
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
