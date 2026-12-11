import React from "react";
import { useTranslation } from "react-i18next";
import { getLemmy } from "@shared/utils/links/getLemmy";
import { App } from "@shared/data/App";
import { useGoatCounterEvents } from "../../../../../hooks/useGoatCounterEvents";
import { ExternalLink } from "@components/common/ExternalLink";

export function LemmyLink({ app }: { app: App }) {
  const { t } = useTranslation();

  useGoatCounterEvents();

  const link = getLemmy(app.community.lemmy);

  if (!link) {
    return null;
  }

  return (
    <ExternalLink
      className="community"
      href={link}
      title={t("app.community.lemmy")}
      data-goatcounter-click="/app/community"
      data-goatcounter-title="Follows a community link of an app."
      data-goatcounter-referrer={`https://osm-apps.org/app/${app.id}`}
    >
      <img src="/assets/lemmy.svg" alt="Lemmy" className="h-[18px]" />
    </ExternalLink>
  );
}
