import { chain, uniqBy, upperFirst, words } from "lodash";

import { toUrl } from "@shared/utils/url";
import { equalsIgnoreCase } from "@shared/utils/string";
import { getFrameworkDisplay } from "@actions/lib/getFrameworkDisplay";
import { getPlatformDisplay } from "@actions/lib/getPlatformDisplay";
import { getProgrammingLanguageDisplay } from "@actions/lib/getProgrammingLanguageDisplay";
import { isFreeAndOpenSourceLicense } from "@actions/lib/isFreeAndOpenSource";
import { createOctokit } from "@actions/lib/crawler/createOctokit";
import {
  getGitHubDescriptionForMode,
  getGitHubDescriptionSourceLanguage,
  getReliableGitHubDescriptionLanguage,
  type GitHubDescriptionMode,
} from "@actions/lib/crawler/gitHubDescription";
import { getBlackList } from "@actions/lib/getBlackList";

const ignoredTopics = [
  // OpenStreetMap
  "openstreetmap",
  "osm",
  "openstreetmaps",
  "open-street-map",
  "openstreetmap-data",
  "osm-data",

  // General map
  "map",
  "maps",
  "mapping",
  "geo",
  "cartography",

  // General
  "gui",
  "gui-application",
  "application",
  "app",
  "static-website",
  "static-site",

  // Hosting/Dev platform
  "github-page",
  "azure",
  "jekyll",
  "firebase",
  "firebase-auth",
  "firebase-firestore",
  "firebase-realtime-database",
  "github",
  "github",
  "github-actions",
  "git",
  "svn",
  "kubernetes",
  "k8s",
  "dataviz",

  // Not specific enough
  "520",
  "705",
  "955",
  "1050",

  // Used feature/standard
  "mqtt",

  // Offtopic
  "multilanguage",
  "released",
  "help-wanted",
  "psram-needed",

  // License
  "agplv3",
  "gplv3",
  "foss",
  "open-source",

  // Tools
  "cmake",
  "tkinter",

  // Events
  "hacktoberfest",
  "hactoberfest",
  "hakctoberfest",
  "hactoberfest2019",
  "hacktoberfest2020",
  "hacktoberfest2021",
  "hacktoberfest2022",
  "hacktoberfest2023",
  "30daymapchallenge",
  "eccv2020",

  // Companies
  "interline-io",
];

export function transformGitHubResult(
  eld: any,
  result: any,
  descriptionMode: GitHubDescriptionMode = "english",
) {
  let language: string | undefined;
  if (
    result.description &&
    (words(result.description).length >= 6 || result.description.length > 42)
  ) {
    const detected = eld.detect(result.description);
    language = getReliableGitHubDescriptionLanguage(detected);
  }

  const topics = result.repositoryTopics.nodes.map(
    (n: any) => n.topic.name,
  ) as string[];

  const mul = topics.includes("multilanguage");

  return {
    name: (result.name || "")
      .replaceAll("-", " ")
      .replaceAll("_", " ")
      .split(" ")
      .map((w: any) => upperFirst(w))
      .join(" "),
    unmaintained: result.isArchived,
    lastRelease: result.latestRelease?.publishedAt.substring(0, 10),
    description: getGitHubDescriptionForMode(
      result.descriptionHTML || "",
      language,
      descriptionMode,
    ),
    images: result.usesCustomOpenGraphImage ? [result.openGraphImageUrl] : [],
    logos: [],
    website: toUrl(result.homepageUrl),
    documentation: result.hasWikiEnabled
      ? result.url + "/wiki/"
      : result.url || "",
    author: `<a href='${result.owner.url}' target='_blank' rel='noreferrer'>${result.owner.login}</a> and other <a href='${result.url}/graphs/contributors' target='_blank' rel='noreferrer'>contributors</a>`,
    libre: isFreeAndOpenSourceLicense(result.licenseInfo?.spdxId),
    license:
      result.licenseInfo?.spdxId !== "NOASSERTION" && result.licenseInfo?.spdxId
        ? [result.licenseInfo.spdxId]
        : [],
    sourceCode: result.url || "",
    programmingLanguages: chain(result.languages.edges)
      .sortBy((e) => e.size)
      .reverse()
      .map((e) => getProgrammingLanguageDisplay(e.node.name) || e.node.name)
      .take(6),
    languages: [...(language ? [language] : []), ...(mul ? ["mul"] : [])],
    languagesUrl: "",
    genre: [],
    topics: chain(topics)
      .filter((t) => !equalsIgnoreCase(t, result.name))
      .filter((t) => !ignoredTopics.includes(t))
      .map((t) => t.replaceAll("-", " "))
      .map(upperFirst)
      .filter((t) => !getPlatformDisplay(t))
      .filter((t) => !getFrameworkDisplay(t))
      .filter((t) => !getProgrammingLanguageDisplay(t))
      .uniq()
      .value(),
    platform: chain(topics)
      .map((t) => t.replaceAll("-", " "))
      .map(upperFirst)
      .map((t) => getPlatformDisplay(t))
      .filter((t) => !!t)
      .uniq()
      .value(),
    coverage: [],
    install: {},
    community: {
      githubDiscussions: result.hasDiscussionsEnabled
        ? result.nameWithOwner
        : "",
      issueTracker: result.hasIssuesEnabled ? result.url + "/issues/" : "",
    },
    funding: result.fundingLinks.map((l: any) => ({
      url: toUrl(
        (l.url as string).replace(
          /^https:\/\/github\.com\//,
          "https://github.com/sponsors/",
        ),
      ),
      source: result.url,
    })),
    source: [
      {
        name: "GitHub",
        language: getGitHubDescriptionSourceLanguage(language),
        wiki: "",
        url: result.url,
        lastChange: result.updatedAt,
      },
    ],
  };
}

export async function requestGitHub(octokit: ReturnType<typeof createOctokit>) {
  const results: any[] = [];
  let hasNextPage = true;
  let cursor: string | undefined = undefined;

  const fiveYearsAgo = new Date();
  fiveYearsAgo.setFullYear(fiveYearsAgo.getFullYear() - 5);
  const pushedAfter = fiveYearsAgo.toISOString().substring(0, 10);
  while (hasNextPage && results.length < 1000) {
    const json: any = await searchByTopic(pushedAfter, "desc", octokit, cursor);
    results.push(...json.search.nodes);

    hasNextPage = json.search.pageInfo.hasNextPage;
    cursor = json.search.pageInfo.endCursor;
  }

  hasNextPage = true;
  cursor = undefined;
  while (hasNextPage && results.length < 2000 && !hasDuplicates(results)) {
    const json: any = await searchByTopic(pushedAfter, "asc", octokit, cursor);

    results.push(...json.search.nodes);

    hasNextPage = json.search.pageInfo.hasNextPage;
    cursor = json.search.pageInfo.endCursor;
  }

  // filter out repos from the blacklist
  const blacklist = await getBlackList();
  return results.filter(
    (repo) =>
      !blacklist.some((item) =>
        item.repository.some((n) => repo.nameWithOwner.includes(n)),
      ),
  );
}

export async function searchByRepos(
  repos: { owner: string; repo: string }[],
  octokit: ReturnType<typeof createOctokit>,
) {
  const batchSize = 25;
  const results: any[] = [];

  for (let i = 0; i < repos.length; i += batchSize) {
    const batch = repos.slice(i, i + batchSize);

    const query = batch.map((r) => `repo:${r.owner}/${r.repo}`).join(" ");

    const json: any = await search(query, octokit);
    results.push(...json.search.nodes);
  }

  return results;
}

/**
 * @param pushedAfter date of last commit, should be newer
 */
async function searchByTopic(
  pushedAfter: string,
  sort: string,
  octokit: ReturnType<typeof createOctokit>,
  cursor?: string | undefined,
) {
  return search(
    `topic:openstreetmap,openstreetmap-data,overpass-api pushed:>${pushedAfter} stars:>=3 sort:stars-${sort} -topic:api-client,vscode-extension`,
    octokit,
    cursor,
  );
}

async function search(
  query: string,
  octokit: ReturnType<typeof createOctokit>,
  cursor?: string | undefined,
) {
  const fullQuery = `
    query {
      search(
        query: "${query}"
        type: REPOSITORY
        first: 25 ${cursor ? `, after: "${cursor}"` : ""}
      ) {
        pageInfo {
          hasNextPage
          endCursor
        }
        nodes {
          ... on Repository {
            name
            nameWithOwner
            description
            descriptionHTML
            url
            homepageUrl
            openGraphImageUrl
            usesCustomOpenGraphImage
            stargazerCount
            isArchived
            hasDiscussionsEnabled
            hasIssuesEnabled
            hasWikiEnabled
            updatedAt
            licenseInfo {
              spdxId
            }
            owner {
              login
              url
            }
            repositoryTopics(first: 100) {
              nodes {
                topic {
                  name
                }
              }
            }
            latestRelease {
              publishedAt 
            }    
            languages(first: 100) {
              edges {
                node {
                  name
                }
                size
              }
            }
            fundingLinks {
              url
            }
          }
        }
      }
    }
    `;
  console.info(
    `Load: https://api.github.com/graphql, body: ${JSON.stringify({ query: fullQuery.replace(/\s+/g, " ").replaceAll('\\"', '"') })}`,
  );

  return await octokit.graphql(fullQuery);
}

function hasDuplicates(a: any[]) {
  return uniqBy(a, (a) => a.nameWithOwner).length !== a.length;
}
