import { App } from "@shared/data/App";
// import { loadAppsFromGitHub } from "@actions/lib/utilities/loadAppsFromSource/gitHub";
import {
  loadAppsFromOsmWikiServiceItems,
  loadAppsFromOsmWikiLayers,
  loadAppsFromOsmWikiSoftwares,
} from "@actions/lib/loadAppsFromSource/osmWiki";
import { chain } from "lodash";
import { addOrMergeApp } from "./addOrMergeApp";
import { getKnownApps } from "@actions/lib/getKnownApps";
// import { loadAppsFromTagInfoProjects } from "@actions/lib/utilities/loadAppsFromSource/tagInfo";
import { loadAppsFromWikidata } from "@actions/lib/loadAppsFromSource/wikidata";
import { AppTranslationQueries } from "@actions/lib/crawler/wikidata";
import { loadAppsFromGitHub } from "@actions/lib/loadAppsFromSource/gitHub";
import { createOctokit } from "@actions/lib/crawler/createOctokit";

export async function loadApps(octokit: ReturnType<typeof createOctokit>) {
  const knownApps = await getKnownApps();

  const appsByLang: Record<string, App[]> = {};
  const languageMode = "notEn";

  chain(
    await Promise.all([
      loadAppsFromOsmWikiSoftwares(languageMode),
      loadAppsFromOsmWikiLayers(languageMode),
      loadAppsFromWikidata(AppTranslationQueries),
      loadAppsFromOsmWikiServiceItems(languageMode),
      loadAppsFromGitHub(octokit, "localized"),
      // loadAppsFromTagInfoProjects(),
    ]),
  )
    .flatMap((a) => a)
    .filter(
      (app) =>
        !!app.source[0].language && app.source[0].language !== "en",
    )
    .groupBy((app) => app.source[0].language)
    .forEach((apps, lang) => {
      appsByLang[lang] = [];
      apps.forEach((app) =>
        addOrMergeApp(appsByLang[lang], knownApps, app, {
          includeRepositoryForUniqueCheck: app.source[0].name === "GitHub",
          checkWebsiteWithRepo: app.source[0].name === "taginfo",
          includeSourceForUniqueCheck: app.source[0].name === "Wikidata",
          // The language of github is only recognized automatically based on the description, so if
          // there is another source, use language from there
          onlyAddLanguageIfEmpty: app.source[0].name === "GitHub",
        }),
      );
    })
    .value();

  return appsByLang;
}
