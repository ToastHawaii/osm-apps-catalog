import { templateData } from "./templateData";
import { getLocalizedValue } from "./getLocalizedValue";
import { equalsIgnoreCase, equalsYes } from "@shared/utils/string";
import i18next from "i18next";
import { App } from "@shared/data/App";
import { newUrl } from "@shared/utils/url";
import { toISODate } from "@lib/utils";

function isUnknown(value: string | string[] | undefined): value is undefined {
  if (Array.isArray(value)) {
    if (value.length === 0) {
      return true;
    } else if (value.length === 2) {
      return (
        equalsIgnoreCase(value[0], "yes") && equalsIgnoreCase(value[1], "no")
      );
    }
    return false;
  }

  return equalsIgnoreCase(value, "?") || !value;
}

function toWikiText(text = "") {
  text = text.replaceAll(/!!/g, "!&#33;");

  // Matches sanitized anchors: any attributes after href (target, rel, ...),
  // label without other html tags. HTML entities in href (&amp;) are decoded for wiki.
  const regex = /<a href="(https?:\/\/[^"]+)"[^>]*>([^<]*)<\/a>/i;

  let match = regex.exec(text);
  while (match) {
    const url = match[1].replaceAll("&amp;", "&");
    const label = match[2];

    if (url.startsWith("https://wiki.openstreetmap.org/wiki/")) {
      text = text.replace(regex, `[[${url.substring(36)}|${label}]]`);
    } else {
      text = text.replace(regex, `[${url} ${label}]`);
    }

    match = regex.exec(text);
  }

  return text;
}

export function toWikiTable(
  apps: App[],
  params: {
    label: (lang?: string) => string | undefined;
    description: (lang?: string) => string | undefined;
    hasValue: (app: App) => boolean;
    notNo?: (app: App) => boolean;
    renderToWiki: (app: App, lang: string) => string | undefined;
    more?: boolean;
  }[],
  lang: string,
) {
  // Filter params with none values or all no
  params = params
    .filter((p) =>
      apps.some((app) => p.hasValue(app) && (!p.notNo || p.notNo(app))),
    )
    .filter((e) => e);

  const more = params.some((p) => p.more);
  const appWithFields = apps
    .filter((app) =>
      params.some((p) => p.hasValue(app) && (!p.notNo || p.notNo(app))),
    )
    .sort((a, b) => {
      const nameA = a.name?.toUpperCase() || "";
      const nameB = b.name?.toUpperCase() || "";
      if (nameA < nameB) {
        return -1;
      }
      if (nameA > nameB) {
        return 1;
      }

      return 0;
    });

  const url = newUrl(document.location.href);
  url.searchParams.set("lang", lang);

  const rows = params.map((p) => {
    return `! style="left:0" title="${p.description(lang)}" |${p.label(lang)}
${appWithFields
  .map((app) => {
    const value = p.renderToWiki(app, lang) || "";
    return `| title="${p.label(lang)}" ${
      value.startsWith("{{no") ||
      value.startsWith("{{yes") ||
      value.startsWith("{{free") ||
      value.startsWith("style=")
        ? ""
        : "|"
    } ${value}\n`;
  })
  .join("")}`;
  });

  const wikiTable = `<div style="overflow-x:auto;max-width:100%">
{| class="wikitable sticky" style="font-size: 85%; text-align: center; margin-bottom: 0;"
|+
! style="left:0" title="${getLocalizedValue(
    templateData.params["name"].description,
    lang,
  )}" |${getLocalizedValue(templateData.params["name"].label, lang)}
${appWithFields
  .map((app) => {
    const wikiPage =
      app.source.find((s) => s.name === "Software")?.id ||
      app.source.find((s) => s.name === "Layer")?.id;

    return `! style="min-width: ${more ? 160 : 120}px" |[[${toWikiValue(
      wikiPage || app.name,
      lang,
    )}|${toWikiValue(app.name, lang)}]]\n`;
  })
  .join("")}|-
${rows.join("|-\n")}|}
</div>
[[Category:Software lists]]
<p style="font-size:80%">${i18next.t("wiki.generatedByOsmAppsCatalog", {
    link: url,
    date: toISODate(new Date()),
    interpolation: { escapeValue: false },
    lng: lang,
  })}</p>`;
  return wikiTable;
}

export function toWikiValue(
  value: string | string[] | undefined,
  lang: string,
): string {
  if (isUnknown(value)) {
    return "{{?}}";
  }

  if (typeof value === "string") {
    if (equalsYes(value)) {
      return "{{yes}}";
    } else if (equalsIgnoreCase(value, "no")) {
      return "{{no}}";
    } else if (equalsIgnoreCase(value, "none")) {
      return `{{no|${i18next.t("wiki.none", { lng: lang })}}}`;
    }
    return toWikiText(value);
  }

  return value.map((v) => toWikiValue(v, lang)).join(", ");
}
