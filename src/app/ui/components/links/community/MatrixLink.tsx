import React from "react";
import { useTranslation } from "react-i18next";
import { getMatrix } from "@shared/utils/links/getMatrix";
import { App } from "@shared/data/App";
import { useGoatCounterEvents } from "../../../../../hooks/useGoatCounterEvents";
import { ExternalLink } from "@components/common/ExternalLink";

export function MatrixLink({ app }: { app: App }) {
  const { t } = useTranslation();

  useGoatCounterEvents();

  const link = getMatrix(app.community.matrix, app.community.irc);

  if (!link) {
    return null;
  }

  return (
    <ExternalLink
      className="community text-[18px] hover:no-underline"
      href={link}
      title={t("app.community.matrix")}
      data-goatcounter-click="/app/community"
      data-goatcounter-title="Follows a community link of an app."
      data-goatcounter-referrer={`https://osm-apps.org/app/${app.id}`}
    >
      [m]
    </ExternalLink>
  );
}
