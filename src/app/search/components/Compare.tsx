import React from "react";
import { Trans, useTranslation } from "react-i18next";
import { some } from "lodash";
import {
  Alert02Icon,
  LanguageSkillIcon,
  SourceCodeIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Badges } from "../../ui/components/Badges";
import { AppImage } from "@components/common/AppImage";
import { toWikiValue } from "../../ui/lib/toWikiTable";
import { languageCodeToDisplay } from "../../ui/lib/language";
import { getMatrix } from "@shared/utils/links/getMatrix";
import { App } from "@shared/data/App";
import { Score } from "../../ui/components/Score";
import { Group } from "../../ui/components/Group";
import { SourceDisplay } from "../../ui/components/SourceDisplay";
import { State } from "../../ui/lib/State";
import { AsinLink } from "../../ui/components/links/download/AsinLink";
import { FDroidLink } from "../../ui/components/links/download/FDroidLink";
import { ObtainiumLink } from "../../ui/components/links/download/ObtainiumLink";
import { GooglePlayLink } from "../../ui/components/links/download/GooglePlayLink";
import { HuaweiAppGalleryLink } from "../../ui/components/links/download/HuaweiAppGalleryLink";
import { AppleStoreLink } from "../../ui/components/links/download/AppleStoreLink";
import { MicrosoftAppLink } from "../../ui/components/links/download/MicrosoftAppLink";
import { WebsiteLink } from "../../ui/components/links/download/WebsiteLink";
import { ForumLink } from "../../ui/components/links/community/ForumLink";
import { ForumTagLink } from "../../ui/components/links/community/ForumTagLink";
import { MatrixLink } from "../../ui/components/links/community/MatrixLink";
import { MastodonLink } from "../../ui/components/links/community/MastodonLink";
import { LemmyLink } from "../../ui/components/links/community/LemmyLink";
import { BlueskyLink } from "../../ui/components/links/community/BlueskyLink";
import { RedditLink } from "../../ui/components/links/community/RedditLink";
import { SlackLink } from "../../ui/components/links/community/SlackLink";
import { TelegramLink } from "../../ui/components/links/community/TelegramLink";
import { GitHubDiscussionsLink } from "../../ui/components/links/community/GitHubDiscussionsLink";
import { IssueTrackerLink } from "../../ui/components/links/community/IssueTrackerLink";
import { useGoatCounterEvents } from "@hooks/useGoatCounterEvents";
import { plainText } from "@shared/utils/plainText";
import { ExternalLink } from "@components/common/ExternalLink";
import { SourceCodeLink } from "@app/ui/components/links/download/SourceCodeLink";
import { getAppleAppStore } from "@shared/utils/links/getAppleAppStore";
import { getMicrosoftStore } from "@shared/utils/links/getMicrosoftStore";
import { getAsin } from "@shared/utils/links/getAsin";
import { getFDroid } from "@shared/utils/links/getFDroid";
import { getTelegram } from "@shared/utils/links/getTelegram";
import { getGitHubDiscussions } from "@shared/utils/links/getGitHubDiscussions";
import { getReddit } from "@shared/utils/links/getReddit";
import { getForumTag } from "@shared/utils/links/getForumTag";
import { getBluesky } from "@shared/utils/links/getBluesky";
import { getGooglePlay } from "@shared/utils/links/getGooglePlay";
import { getHuaweiAppGallery } from "@shared/utils/links/getHuaweiAppGallery";
import { getMastodon } from "@shared/utils/links/getMastodon";
import { getLemmy } from "@shared/utils/links/getLemmy";
import { Formatted } from "@components/common/Formatted";
import { newUrl } from "@shared/utils/url";

export function Compare({
  apps,
  lang,
  state,
  isInitState,
}: {
  apps: App[];
  lang: string;
  state: State;
  isInitState: (key?: string | undefined) => boolean;
}) {
  const { t } = useTranslation();

  useGoatCounterEvents();

  function getDelimiter(app: App) {
    const desc = plainText(app.description || app.subtitle || "");
    return desc
      ? desc.endsWith(".") || desc.endsWith("?") || desc.endsWith("!")
        ? " "
        : " – "
      : "";
  }

  return (
    <>
      <div className="sticky top-13.25 z-2 table-row bg-white md:top-17.25">
        <div className="cell header param-title"></div>
        {apps.map((app) => (
          <div
            key={app.id}
            className="cell header with-corner-badge text-center"
          >
            <Score app={app} />
            <h4 className="font-bold">
              {app.website ? (
                <ExternalLink href={app.website}>{app.name}</ExternalLink>
              ) : (
                app.name
              )}
            </h4>
          </div>
        ))}
      </div>

      {/* General */}
      <Group
        id="general"
        display={t("compare.group.header.general")}
        params={[
          {
            label: () => "",
            description: () => "",
            hasValue: (app) => !!app.imageWiki,
            renderToHtml: (app) => <AppImage app={app} />,
            renderToWiki: (app) =>
              app.imageWiki ? `[[File:${app.imageWiki}|160px]]` : "",
            centered: true,
          },
          {
            label: () => "",
            description: () => "",
            hasValue: (app) =>
              !!app.website || some(app.install) || !!app.sourceCode,
            renderToHtml: (app) => (
              <>
                {!!app.website || some(app.install) ? (
                  <>
                    <WebsiteLink app={app} />
                    <FDroidLink app={app} />
                    <ObtainiumLink app={app} />
                    <GooglePlayLink app={app} />
                    <HuaweiAppGalleryLink app={app} />
                    <AsinLink app={app} />
                    <AppleStoreLink app={app} />
                    <MicrosoftAppLink app={app} />
                  </>
                ) : (
                  <SourceCodeLink app={app} />
                )}
              </>
            ),
            renderToWiki: (app, lang) =>
              [
                app.website
                  ? `[${app.website} ${t("app.website", { lng: lang })}]`
                  : "",
                getFDroid(app.install.fDroidID)
                  ? `[${getFDroid(app.install.fDroidID)} ${t("app.install.fDroid", { lng: lang })}]`
                  : "",
                app.install.obtainiumLink
                  ? `[${app.install.obtainiumLink} ${t("app.install.obtainium", { lng: lang })}]`
                  : "",
                getGooglePlay(app.install.googlePlayID)
                  ? `[${getGooglePlay(app.install.googlePlayID)} ${t("app.install.googlePlay", { lng: lang })}]`
                  : "",
                getAsin(app.install.asin)
                  ? `[${getAsin(app.install.asin)} ${t("app.install.asin", {
                      lng: lang,
                    })}]`
                  : "",
                getHuaweiAppGallery(app.install.huaweiAppGalleryID)
                  ? `[${getHuaweiAppGallery(app.install.huaweiAppGalleryID)} ${t("app.install.huaweiAppGallery", { lng: lang })}]`
                  : "",
                getAppleAppStore(
                  app.install.appleStoreID || app.install.macAppStoreID,
                )
                  ? `[${getAppleAppStore(app.install.appleStoreID || app.install.macAppStoreID)} ${t("app.install.appleStore", { lng: lang })}]`
                  : "",
                getMicrosoftStore(app.install.microsoftAppID)
                  ? `[${getMicrosoftStore(app.install.microsoftAppID)} ${t("app.install.microsoftApp", { lng: lang })}]`
                  : "",
                !app.website && !some(app.install) && !!app.sourceCode
                  ? `[${app.sourceCode} ${t("app.sourceCode", { lng: lang })}]`
                  : "",
              ]
                .filter((o) => o)
                .join(", "),
          },
          {
            label: (lang) => t("app.props.genre.label", { lng: lang }),
            description: (lang) =>
              t("app.props.genre.description", { lng: lang }),
            hasValue: (app) => app.genre?.length > 0,
            renderToHtml: (app) => <Badges values={app.genre} />,
            renderToWiki: (app) => toWikiValue(app.genre?.join(", "), lang),
          },
          {
            label: (lang) => t("app.props.description.label", { lng: lang }),
            description: (lang) =>
              t("app.props.description.description", {
                lng: lang,
              }),
            hasValue: (app) => !!(app.description || app.subtitle),
            renderToHtml: (app) => (
              <>
                <Formatted htmlText={app.description || app.subtitle || ""} />
                {app.documentation && (
                  <>
                    {getDelimiter(app)}
                    <ExternalLink
                      href={app.documentation}
                      icon
                      data-goatcounter-click="/app/more"
                      data-goatcounter-title="Goes to the learn more page of an app."
                      data-goatcounter-referrer={`https://osm-apps.org/app/${app.id}`}
                    >
                      {t("app.learnMore", {
                        website: newUrl(app.documentation).host,
                      })}
                    </ExternalLink>
                  </>
                )}
              </>
            ),
            renderToWiki: (app) =>
              toWikiValue(
                app.subtitle || app.descriptionShort || app.description,
                lang,
              ),
            more: true,
          },
          {
            label: (lang) => t("app.props.platform.label", { lng: lang }),
            description: (lang) =>
              t("app.props.platform.description", { lng: lang }),
            hasValue: (app) => app.platform?.length > 0,
            renderToHtml: (app) => <Badges values={app.platform} />,
            renderToWiki: (app) => toWikiValue(app.platform.join(", "), lang),
            focus: !!state.platforms.length && !isInitState?.("platforms"),
          },
          {
            label: (lang) => t("app.props.date.label", { lng: lang }),
            description: (lang) =>
              t("app.props.date.description", { lng: lang }),
            hasValue: (app) => !!(app.lastRelease || app.unmaintained),
            renderToHtml: (app) => (
              <>
                {app.lastRelease
                  ? app.lastRelease
                  : app.unmaintained
                    ? "????-??-??"
                    : ""}
                {app.unmaintained ? (
                  <>
                    {" "}
                    <span className="text-orange-400">
                      <Trans
                        i18nKey={"app.unmaintained"}
                        components={{
                          icon: (
                            <HugeiconsIcon
                              icon={Alert02Icon}
                              className="inline-block"
                              strokeWidth={2}
                              size={16}
                            />
                          ),
                        }}
                      />
                    </span>
                  </>
                ) : (
                  ""
                )}
              </>
            ),
            renderToWiki: (app, lang) =>
              toWikiValue(
                (app.unmaintained
                  ? `style="background-color: #ffc680" | `
                  : "") +
                  (app.lastRelease
                    ? app.lastRelease
                    : app.unmaintained
                      ? "????-??-??"
                      : "") +
                  (app.unmaintained
                    ? " " +
                      t("app.unmaintained.wiki", { icon: `⚠️`, lng: lang })
                    : ""),
                lang,
              ),
          },
          {
            label: (lang) => t("app.props.languages.label", { lng: lang }),
            description: (lang) =>
              t("app.props.languages.description", {
                lng: lang,
              }),
            hasValue: (app) =>
              !!app.languagesUrl || !!(app.languages.length > 0),
            renderToHtml: (app) => (
              <>
                {app.languagesUrl ? (
                  <ExternalLink
                    href={app.languagesUrl}
                    data-goatcounter-click="/app/translation-contribution"
                    data-goatcounter-title="Goes to the translation contribution page of an app."
                    data-goatcounter-referrer={`https://osm-apps.org/app/${app.id}`}
                    icon
                  >
                    {app.languages.length > 0 ? (
                      <Badges values={app.languages} />
                    ) : (
                      <HugeiconsIcon
                        icon={LanguageSkillIcon}
                        className="inline-block"
                        strokeWidth={2}
                        size={16}
                      />
                    )}
                  </ExternalLink>
                ) : (
                  <Badges values={app.languages} />
                )}
              </>
            ),
            renderToWiki: (app) =>
              toWikiValue(
                app.languagesUrl
                  ? `[${app.languagesUrl}${
                      app.languages.length > 0
                        ? app.languages.join(", ")
                        : languageCodeToDisplay("mul")
                    }]`
                  : app.languages.join(", "),
                lang,
              ),
            more: true,
            focus:
              (!!state?.languages.length && !isInitState?.("languages")) ||
              state?.contribute.includes("translate"),
          },
          {
            label: (lang) => t("app.props.coverage.label", { lng: lang }),
            description: (lang) =>
              t("app.props.coverage.description", { lng: lang }),
            hasValue: (app) => !!(app.coverage && app.coverage.length),
            renderToHtml: (app) => <>{app.coverage[app.coverage.length - 1]}</>,
            renderToWiki: (app) =>
              toWikiValue(app.coverage[app.coverage.length - 1], lang),
            focus: !!state?.coverage.length && !isInitState?.("coverage"),
          },
          {
            label: (lang) => t("app.community", { lng: lang }),
            description: () => "",
            hasValue: (app) =>
              Object.values(app.community).filter((v) => v).length > 0,
            renderToHtml: (app) => (
              <>
                <ForumLink app={app} />
                <ForumTagLink app={app} />
                <MatrixLink app={app} />
                <MastodonLink app={app} />
                <LemmyLink app={app} />
                <BlueskyLink app={app} />
                <RedditLink app={app} />
                <SlackLink app={app} />
                <TelegramLink app={app} />
                <GitHubDiscussionsLink app={app} />
                <IssueTrackerLink app={app} />
              </>
            ),
            renderToWiki: (app, lang) =>
              [
                app.community.forum
                  ? `[${app.community.forum} ${t("app.community.forum", {
                      lng: lang,
                    })}]`
                  : "",
                getForumTag(app.community.forumTag)
                  ? `[${getForumTag(app.community.forumTag)} ${t("app.community.forumTag", { lng: lang })}]`
                  : "",
                getMatrix(app.community.matrix, app.community.irc)
                  ? `[${getMatrix(
                      app.community.matrix,
                      app.community.irc,
                    )} ${t("app.community.matrix", { lng: lang })}]`
                  : "",
                getMastodon(app.community.mastodon)
                  ? `[${getMastodon(app.community.mastodon)} ${t(
                      "app.community.mastodon",
                      { lng: lang },
                    )}]`
                  : "",
                getLemmy(app.community.lemmy)
                  ? `[${getLemmy(app.community.lemmy)} ${t(
                      "app.community.lemmy",
                      { lng: lang },
                    )}]`
                  : "",
                getBluesky(app.community.bluesky)
                  ? `[${getBluesky(app.community.bluesky)} ${t(
                      "app.community.bluesky",
                      { lng: lang },
                    )}]`
                  : "",
                getReddit(app.community.reddit)
                  ? `[${getReddit(app.community.reddit)} ${t(
                      "app.community.reddit",
                      { lng: lang },
                    )}]`
                  : "",
                app.community.slack
                  ? `[${app.community.slack} ${t("app.community.slack", {
                      lng: lang,
                    })}]`
                  : "",
                getTelegram(app.community.telegram)
                  ? `[${getTelegram(app.community.telegram)} ${t(
                      "app.community.telegram",
                      { lng: lang },
                    )}]`
                  : "",
                getGitHubDiscussions(app.community.githubDiscussions)
                  ? `[${getGitHubDiscussions(app.community.githubDiscussions)} ${t(
                      "app.community.githubDiscussions",
                      {
                        lng: lang,
                      },
                    )}]`
                  : "",
                app.community.issueTracker
                  ? `[${app.community.issueTracker} ${t(
                      "app.community.issueTracker",
                      { lng: lang },
                    )}]`
                  : "",
              ]
                .filter((o) => o)
                .join(", "),
            focus:
              state?.contribute.includes("discuss") ||
              state?.contribute.includes("test"),
          },
          {
            label: (lang) => t("app.props.author.label", { lng: lang }),
            description: (lang) =>
              t("app.props.author.description", { lng: lang }),
            hasValue: (app) => !!app.author,
            renderToHtml: (app) => (
              <span
                dangerouslySetInnerHTML={{ __html: app.author || "" }}
              ></span>
            ),
            renderToWiki: (app) => toWikiValue(app.author, lang),
          },
          {
            label: (lang) => t("app.props.price.label", { lng: lang }),
            description: (lang) =>
              t("app.props.price.description", { lng: lang }),
            hasValue: (app) => !!app.price,
            renderToHtml: (app) => <>{app.price}</>,
            renderToWiki: (app) =>
              toWikiValue(
                app.gratis
                  ? `{{free|{{TranslationOf gratis|{{{lang|}}}}}}}`
                  : app.price,
                lang,
              ),
          },
          {
            label: (lang) => t("app.props.license.label", { lng: lang }),
            description: (lang) =>
              t("app.props.license.description", { lng: lang }),
            hasValue: (app) => !!(app.license && app.license.length > 0),
            renderToHtml: (app) => (
              <Badges values={app.license} dangerouslySetInnerHTML />
            ),
            renderToWiki: (app) =>
              app.libre
                ? `{{free|${toWikiValue(app.license, lang) || "{{?}}"}}}`
                : toWikiValue(app.license, lang),
          },
          {
            label: (lang) => t("app.props.code.label", { lng: lang }),
            description: (lang) =>
              t("app.props.code.description", {
                lng: lang,
              }),
            hasValue: (app) => !!app.programmingLanguages?.length,
            renderToHtml: (app) => <Badges values={app.programmingLanguages} />,
            renderToWiki: (app) =>
              toWikiValue(app.programmingLanguages?.join(", "), lang),
            focus: !!state?.programmingLanguages.length,
          },
          {
            label: (lang) => t("app.props.repo.label", { lng: lang }),
            description: (lang) =>
              t("app.props.repo.description", { lng: lang }),
            hasValue: (app) => !!app.sourceCode,
            renderToHtml: (app) =>
              app.sourceCode ? (
                <ExternalLink
                  href={app.sourceCode}
                  data-goatcounter-click="/app/source-code"
                  data-goatcounter-title="Goes to source code of an app."
                  data-goatcounter-referrer={`https://osm-apps.org/app/${app.id}`}
                >
                  <HugeiconsIcon icon={SourceCodeIcon} strokeWidth={2} />
                </ExternalLink>
              ) : null,
            renderToWiki: (app) =>
              toWikiValue(
                app.sourceCode ? `[${app.sourceCode} </>]` : "",
                lang,
              ),
            focus: state?.contribute.includes("develop"),
          },
          {
            label: (lang) => t("app.source", { lng: lang }),
            description: (lang) => t("app.source.description", { lng: lang }),
            hasValue: () => true,
            renderToHtml: (app) => <SourceDisplay app={app} />,
            focus: state?.contribute.includes("document"),
          },
        ]}
        apps={apps}
        lang={lang}
      />

      {/* Map display */}
      <Group
        id="map"
        display={t("compare.group.header.map")}
        params={[
          "map",
          "mapData",
          "datasource",
          "rotateMap",
          "3D",
          "showWebsite",
          "showPhoneNumber",
          "showOpeningHours",
        ]}
        apps={apps}
        lang={lang}
      />

      {/* Routing */}
      <Group
        id="routing"
        display={t("compare.group.header.routing")}
        params={[
          "routing",
          "createRouteManually",
          "calculateRoute",
          "createRouteViaWaypoints",
          "profiles",
          "turnRestrictions",
          "calculateRouteOffline",
          "routingProviders",
          "avoidTraffic",
          "trafficProvider",
        ]}
        apps={apps}
        lang={lang}
      />

      {/* Navigating */}
      <Group
        id="navigating"
        display={t("compare.group.header.navigating")}
        params={[
          "navigating",
          "findLocation",
          "findNearbyPOI",
          "navToPoint",
          "voice",
          "keepOnRoad",
          "turnLanes",
          "withoutGPS",
          "predefinedRoute",
        ]}
        apps={apps}
        lang={lang}
      />

      {/* Tracking */}
      <Group
        id="tracking"
        display={t("compare.group.header.tracking")}
        params={[
          "tracking",
          "customInterval",
          "trackFormats",
          "geotagging",
          "fastWayPointAdding",
          "uploadGPX",
        ]}
        apps={apps}
        lang={lang}
      />

      {/* Monitoring */}
      <Group
        id="monitoring"
        display={t("compare.group.header.monitoring")}
        params={[
          "monitoring",
          "showTrack",
          "showExistingTrack",
          "showAltitudeDiagram",
          "showDOP",
          "showSatellites",
          "showNMEAlive",
          "showSpeed",
          "sendPosition",
        ]}
        apps={apps}
        lang={lang}
      />

      {/* Editing */}
      <Group
        id="editing"
        display={t("compare.group.header.editing")}
        params={[
          "addPOI",
          "editPOI",
          "addWay",
          "editGeom",
          "editTags",
          "editRelations",
          "viewNotes",
          "createNotes",
          "editNotes",
          "editSource",
          "offsetDBsupport",
          "uploadOSMData",
        ]}
        apps={apps}
        lang={lang}
      />

      {/* Rendering */}
      <Group
        id="rendering"
        display={t("compare.group.header.rendering")}
        params={["rendererOutputFormats"]}
        apps={apps}
        lang={lang}
      />

      {/* Accessibility */}
      <Group
        id="accessibility"
        display={t("compare.group.header.accessibility")}
        params={[
          "accessibility",
          "textOnlyUI",
          "brailleUI",
          "explorerMode",
          "publicTransportMode",
          "dangerWarnings",
          "screenReader",
          "screenReaderLang",
        ]}
        apps={apps}
        lang={lang}
      />
    </>
  );
}
