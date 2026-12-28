import { chain, debounce } from "lodash";
import React, { useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { useNavigate } from "react-router";

import { ProgrammingLanguageSelect } from "@app/search/components/ProgrammingLanguageSelect";
import { TagSelect } from "@app/search/components/TagSelect";
import { NoResults } from "@app/search/NoResults";
import { AppCompact } from "@components/common/AppCompact";
import { ExternalLink } from "@components/common/ExternalLink";
import { useIsTechDomain } from "@hooks/useIsTechDomain";
import { useRoute } from "@hooks/useRoute";
import {
  DefaultTagsReorganization,
  TechDefaultTagsReorganization,
} from "@lib/tagsReorganizer";
import { App } from "@shared/data/App";
import { plainText } from "@shared/utils/plainText";

import { featureFlags } from "../../../src/featureFlags";
import { useSearchState } from "../../hooks/useSearchState";
import { useFilter } from "../../lib/filter";
import { Filters } from "../ui/components/filters";
import { LazyInitMore } from "../ui/components/LazyInitMore";
import { NotFoundApps } from "../ui/components/NotFoundApps";
import { ViewSelect } from "../ui/components/ViewSelect";
import { PagedList } from "../ui/PagedList";
import { Compare } from "./components/Compare";
import { ContributeSelect, mapping } from "./components/ContributeSelect";
import { CoverageSelect } from "./components/CoverageSelect";
import { LanguageSelect } from "./components/LanguageSelect";
import { PlatformSelect } from "./components/PlatformSelect";
import { RelatedApps } from "./components/RelatedApps";
import { SearchComponent } from "./components/search";
import { TopicSelect } from "./components/TopicSelect";

// @ts-expect-error used to load styles
import "slim-select/styles";
// @ts-expect-error used to load styles
import "../../styles.css";
// @ts-expect-error used to load styles
import "../../index.css";

/** a small wrapper around search component that makes searching even smoother */
function SearchField({ apps }: { apps: App[] }) {
  const [state, setState] = useSearchState();

  const [isUserTyping, setIsUserTyping] = useState(false);

  return (
    <SearchComponent
      apps={apps}
      value={state.search}
      onChange={debounce((value) => {
        setState("search", value, { replace: isUserTyping });
        setIsUserTyping(true);
      }, 500)}
      onBlur={() => {
        setIsUserTyping(false);
      }}
    />
  );
}

function PageMeta({ apps }: { apps: App[] }) {
  const { t } = useTranslation();
  const [state] = useSearchState();

  return (
    <>
      <title>{`${t(`filter.category.${state.category}`, {
        numberOfApps: apps.length,
      })} – OSM Apps Catalog`}</title>
      <meta
        name="description"
        content={plainText(
          t(`category.${state.category}.description`, {
            numberOfApps: apps.length,
          }),
        )}
      />
    </>
  );
}

export function Search({ apps }: { apps: App[] }) {
  const { t, i18n } = useTranslation();

  const isTechView = useIsTechDomain();
  const routes = useRoute();
  const navigate = useNavigate();
  const [state, setState, , isInitState] = useSearchState();
  const [moreFilters, setMoreFilters] = useState(isTechView);

  const [filteredApps, findSimilarApps] = useFilter({ apps, ...state });
  if (filteredApps.length > 300 && state.view !== "list") {
    setState("view", "list");
  }

  return (
    <>
      <PageMeta apps={filteredApps} />
      <div className="sticky left-0 pb-4 text-center">
        <p className="description" style={{ margin: "5px 10px" }}>
          {state.category === "all" && filteredApps.length !== apps.length ? (
            <Trans
              i18nKey="category.all.description.filtered"
              values={{
                numberOfApps: filteredApps.length,
                totalNumberOfApps: apps.length,
              }}
              components={{
                o: <ExternalLink href="https://openstreetmap.org/about" />,
              }}
            />
          ) : (
            <Trans
              i18nKey={`category.${state.category}.description`}
              values={{
                numberOfApps: filteredApps.length,
              }}
              components={{
                o: <ExternalLink href="https://openstreetmap.org/about" />,
                // oxlint-disable-next-line jsx-a11y/control-has-associated-label jsx-a11y/anchor-has-content
                s: <a href={routes.docs.score()} />,
              }}
            />
          )}
        </p>
        <SearchField apps={apps} />{" "}
        <Filters
          active={moreFilters}
          onChange={(value) => setMoreFilters(value)}
        />
        {!moreFilters &&
          (state.tags.length > 0 ||
            state.topics.length > 0 ||
            state.languages.length > 0 ||
            state.platforms.length > 0 ||
            state.programmingLanguages.length > 0 ||
            state.coverage.length > 0 ||
            state.contribute.length > 0) && (
            <p style={{ margin: "5px 10px", lineHeight: 1.5 }}>
              {!isInitState() ? t("filter.preview") : t("filter.preset")}{" "}
              {chain([
                ...state.tags.map((tag) => t(`app.tag.${tag}`)),
                ...state.topics,
                ...state.languages,
                ...state.platforms,
                ...state.programmingLanguages,
                ...state.coverage,
              ])
                .filter((v) => !!v)
                .uniq()
                .map((v) => (
                  <>
                    <button
                      type="button"
                      className="filter-value"
                      onClick={() => {
                        setMoreFilters(true);
                      }}
                    >
                      {v}
                    </button>{" "}
                  </>
                ))
                .value()}
              {chain([...state.contribute])
                .filter((v) => !!v)
                .uniq()
                .map((v) => (
                  <>
                    <button
                      type="button"
                      className="filter-value"
                      onClick={() => {
                        setMoreFilters(true);
                      }}
                    >
                      {t(mapping[v])}
                    </button>{" "}
                  </>
                ))
                .value()}
              {(state.tags.length > 0 ||
                state.topics.length > 0 ||
                state.languages.length > 0 ||
                state.platforms.length > 0 ||
                state.programmingLanguages.length > 0 ||
                state.coverage.length > 0 ||
                state.contribute.length > 0) && (
                <>
                  {" "}
                  <button
                    className="show-all"
                    onClick={() =>
                      navigate(
                        routes.search({
                          search: state.search || undefined,
                          view: state.view as "list" | "compare",
                        }),
                      )
                    }
                  >
                    {t("category.showAll")}
                  </button>
                </>
              )}
            </p>
          )}
        {moreFilters && (
          <span className="mt-1 flex flex-wrap justify-center gap-x-2 gap-y-0.5">
            <TagSelect
              apps={filteredApps}
              selected={state.tags}
              onChange={(newValues) => setState("tags", newValues)}
            />
            {featureFlags.showTopicSelect && (
              <TopicSelect
                apps={filteredApps}
                selected={state.topics}
                onChange={(newValues) => setState("topics", newValues)}
              />
            )}
            <LanguageSelect
              apps={filteredApps}
              selected={state.languages}
              onChange={(newValues) => setState("languages", newValues)}
            />
            <PlatformSelect
              apps={filteredApps}
              selected={state.platforms}
              onChange={(newValues) => setState("platforms", newValues)}
            />
            {isTechView && (
              <ProgrammingLanguageSelect
                apps={filteredApps}
                selected={state.programmingLanguages}
                onChange={(newValues) =>
                  setState("programmingLanguages", newValues)
                }
              />
            )}
            <CoverageSelect
              apps={filteredApps}
              selected={state.coverage}
              onChange={(newValues) => setState("coverage", newValues)}
            />
            <ContributeSelect
              selected={state.contribute}
              onChange={(newValues) => setState("contribute", newValues)}
            />
          </span>
        )}
        {filteredApps.length <= 300 && filteredApps.length > 0 && (
          <ViewSelect
            value={state.view}
            onChange={(newValues) => setState("view", newValues)}
          />
        )}
      </div>
      <>
        {apps.length > 0 &&
          (state.view !== "compare" ? (
            <main className="mx-auto max-w-7xl">
              <div id="list">
                <>
                  <div className="grid auto-rows-auto gap-x-4 gap-y-2 px-6 md:grid-cols-2 md:px-16 lg:grid-cols-3">
                    {filteredApps.length > 0 ? (
                      <PagedList
                        items={filteredApps.map((app) => ({
                          key: app.id,
                          app,
                        }))}
                        Template={({ app }) => (
                          <AppCompact
                            app={app}
                            score
                            tags
                            tagsReorganization={
                              !isTechView
                                ? DefaultTagsReorganization
                                : TechDefaultTagsReorganization
                            }
                          />
                        )}
                      >
                        <RelatedApps findSimilarApps={findSimilarApps} />
                        <NotFoundApps apps={apps} />
                      </PagedList>
                    ) : (
                      <>
                        <NoResults />
                        <NotFoundApps apps={apps} />
                      </>
                    )}
                  </div>
                </>
              </div>
            </main>
          ) : (
            <main>
              {filteredApps.length > 0 ? (
                <div id="compare" className="table">
                  <LazyInitMore>
                    <Compare
                      apps={filteredApps}
                      lang={i18n.resolvedLanguage || "en"}
                      state={state}
                      isInitState={isInitState}
                    />
                  </LazyInitMore>
                </div>
              ) : (
                <NoResults />
              )}
            </main>
          ))}
      </>
    </>
  );
}
