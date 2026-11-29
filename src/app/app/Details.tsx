import { Alert02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import React, { ReactNode } from "react";
import { Trans, useTranslation } from "react-i18next";
import { Link } from "react-router";

import { Contribute } from "@app/app/contribute";
import { Download } from "@app/app/download";
import { LanguageDisplay } from "@app/app/LanguagesDisplay";
import { useAppImages } from "@app/app/useAppImages";
import { Score } from "@app/ui/components/Score";
import { SourceDisplay } from "@app/ui/components/SourceDisplay";
import { AppLogo } from "@components/common/AppLogo";
import { ExternalLink } from "@components/common/ExternalLink";
import { Formatted } from "@components/common/Formatted";
import { Gallery } from "@components/common/Gallery";
import { Badge } from "@components/ui/badge";
import { Card, CardContent, CardHeader } from "@components/ui/card";
import { useIsTechDomain } from "@hooks/useIsTechDomain";
import { useRoute } from "@hooks/useRoute";
import { useDownloadTracking } from "@hooks/useDownloadTracking";
import {
  DefaultTagsReorganization,
  tagsReorganizer,
  TechDefaultTagsReorganization,
} from "@lib/tagsReorganizer";
import { App } from "@shared/data/App";
import { plainText } from "@shared/utils/plainText";
import { newUrl } from "@shared/utils/url";
import { SupportOpenStreetMap } from "@app/app/support/SupportOpenStreetMap";
import { SupportLibreSoftware } from "@app/app/support/SupportLibreSoftware";

export function Details({ app }: { app: App }) {
  const { t } = useTranslation();
  const isTechView = useIsTechDomain();
  const routes = useRoute();

  const { showSupportPanel } = useDownloadTracking();

  const images = useAppImages(app);

  const tagItems = tagsReorganizer(
    app.tags,
    !isTechView ? DefaultTagsReorganization : TechDefaultTagsReorganization,
  );
  const metaData: { title: ReactNode; value: ReactNode }[] = [];

  if (app.languages.length > 0 || !!app.languagesUrl) {
    metaData.push({
      title: t("app.languages"),
      value: <LanguageDisplay app={app} />,
    });
  }

  if (app.coverage.length > 0) {
    metaData.push({
      title: t("app.coverage"),
      value: app.coverage[app.coverage.length - 1],
    });
  }

  if (app.price) {
    metaData.push({
      title: t("app.price"),
      value: app.price,
    });
  }

  if (app.platform.length > 0) {
    metaData.push({
      title: t("app.platforms"),
      value: app.platform.join(", "),
    });
  }

  if (app.lastRelease || app.unmaintained) {
    metaData.push({
      title: t("app.lastRelease"),
      value: (
        <>
          {app.lastRelease || "????-??-??"}
          {app.unmaintained && (
            <>
              {" "}
              <span className="text-orange-400">
                <Trans
                  i18nKey="app.unmaintained"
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
          )}
        </>
      ),
    });
  }

  if (app.author) {
    metaData.push({
      title: t("app.author"),
      value: <Formatted htmlText={app.author} />,
    });
  }

  if (app.license && app.license?.length > 0) {
    metaData.push({
      title: t("app.license"),
      value: <Formatted htmlText={app.license.join(", ")} />,
    });
  }

  if (
    isTechView &&
    app.programmingLanguages &&
    app.programmingLanguages?.length > 0
  ) {
    metaData.push({
      title: t("app.programmingLanguages"),
      value: <Formatted htmlText={app.programmingLanguages.join(", ")} />,
    });
  }

  metaData.push({
    title: t("app.source"),
    value: <SourceDisplay app={app} />,
  });

  if (app.topics.length > 0) {
    metaData.push({
      title: t("app.keywords"),
      value: (
        <div className="flex flex-wrap justify-end gap-1 sm:justify-start">
          {app.topics.map((topic) => (
            <Badge key={topic} variant="secondary" asChild>
              <Link to={routes.search({ topics: [topic] })}>{topic}</Link>
            </Badge>
          ))}
        </div>
      ),
    });
  }

  function getDelimiter() {
    const desc = plainText(app.description || app.subtitle || "");
    return desc
      ? desc.endsWith(".") || desc.endsWith("?") || desc.endsWith("!")
        ? " "
        : " – "
      : "";
  }

  return (
    <>
      {!app.libre && showSupportPanel && (
        <div className="relative mx-auto max-w-3xl px-6 py-2 text-left md:px-0">
          <SupportOpenStreetMap app={app} />
        </div>
      )}
      <div className="relative mx-auto max-w-3xl py-2 text-left">
        <Card className="rounded-none shadow-md md:rounded-2xl">
          <CardHeader className="flex flex-wrap items-center gap-6 px-5 md:px-6">
            <div className="size-25 place-items-center content-center">
              <AppLogo app={app} />
            </div>
            <h1 className="text-2xl font-semibold">{app.name}</h1>

            <Download app={app} />
          </CardHeader>
          <CardContent className="grid gap-4 px-5 md:px-6">
            <div className="flex flex-wrap gap-2">
              {tagItems.map((tag) => (
                <Badge key={tag} variant="outline" asChild>
                  <Link to={routes.search({ tags: [tag] })}>
                    {t(`app.tag.${tag}`)}
                  </Link>
                </Badge>
              ))}
            </div>
            {images.length > 0 && (
              <Gallery images={images} appName={app.name} />
            )}

            <div className="text-base">
              <Formatted htmlText={app.description || app.subtitle || ""} />
              {app.documentation && (
                <>
                  {getDelimiter()}
                  <ExternalLink
                    href={app.documentation}
                    icon
                    data-goatcounter-click="/app/more"
                    data-goatcounter-title="Goes to the learn more page of an app."
                    data-goatcounter-referrer="https://osm-apps.org/"
                  >
                    {t("app.learnMore", {
                      website: newUrl(app.documentation).host,
                    })}
                  </ExternalLink>
                </>
              )}
            </div>
            <div className="mt-8">
              {app.libre && showSupportPanel && (
                <SupportLibreSoftware app={app} />
              )}
              <h2 className="mt-4 text-xl font-semibold">
                {t("app.getInvolved")}
              </h2>
            </div>
            <Card>
              <CardContent>
                <Contribute app={app} />
              </CardContent>
            </Card>

            <h2 className="mt-12 text-xl font-semibold">
              {t("list.moreInfos")}
            </h2>
            <div className="w-full text-sm sm:columns-2 sm:gap-6">
              {metaData.map((d, i) => (
                <dl
                  key={i}
                  className="mb-4 flex break-inside-avoid items-center justify-between gap-4 border-b py-2 last:border-b-0 sm:block sm:border-0 sm:py-0"
                >
                  <dt className="text-muted-foreground">{d.title}</dt>
                  <dd className="text-right sm:text-left">{d.value}</dd>
                </dl>
              ))}
            </div>
          </CardContent>
        </Card>
        <Score
          app={app}
          position="right"
          className="rounded-tr-none md:rounded-tr-lg"
        />
      </div>
    </>
  );
}
