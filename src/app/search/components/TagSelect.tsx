import React from "react";
import { useTranslation } from "react-i18next";
import SlimSelect from "./SlimSelect";
import { App } from "@shared/data/App";
import { chain, difference, isEqual } from "lodash";
import { escapeHtml } from "@shared/utils/string";
import { TagDefinitions } from "@shared/lib/TagDefinitions";

export function TagSelect({
  apps,
  selected = [],
  onChange,
}: {
  apps: App[];
  selected: string[];
  onChange: (newValues: string[]) => void;
}) {
  const { t } = useTranslation();

  const tags = selected.slice();

  tags.push(...apps.flatMap((app) => app.tags));

  const preparedData = chain(tags)
    .groupBy((tag) => tag)
    .map((g) => ({ key: g[0], count: g.length }))
    .sortBy((g) => TagDefinitions.findIndex((t) => t.key === g.key))
    .map((g) => {
      const label = t(`app.tag.${g.key}`);
      if (selected.filter((s) => g.key === s).length > 0) {
        return {
          value: g.key,
          text: label,
          html: escapeHtml(label),
          selected: true,
        };
      } else {
        return {
          value: g.key,
          text: label,
          count: g.count,
          html: `<span class="select-option">(${g.count})</span>${escapeHtml(label)}`,
        };
      }
    })
    .value();

  return (
    <SlimSelect
      className="ss-and"
      data={preparedData}
      multiple
      settings={{
        placeholderText: t("filter.tag"),
        allowDeselect: true,
        showSearch: preparedData.length > 9,
      }}
      events={{
        afterChange: (newOptions) => {
          const newValues = newOptions.map((o) => o.value);
          if (isEqual(newValues, selected)) {
            return;
          }
          const onlyNewValues = difference(newValues, selected);
          if (window.goatcounter?.count && onlyNewValues.length > 0) {
            window.goatcounter.count({
              path: `/?tag=${onlyNewValues.join()}`,
              title: "Has selected a tag.",
              referrer: "https://osm-apps.org/",
              event: true,
            });
          }
          onChange(newValues);
        },
      }}
    />
  );
}
