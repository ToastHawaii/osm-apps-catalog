import React from "react";
import { useTranslation } from "react-i18next";
import { HugeiconsIcon } from "@hugeicons/react";
import { SourceCodeSquareIcon } from "@hugeicons/core-free-icons";

import { App } from "@shared/data/App";
import { useGoatCounterEvents } from "../../../../../hooks/useGoatCounterEvents";
import { contribute } from "@shared/lib/filters";
import { ExternalLink } from "@components/common/ExternalLink";

export function SourceCodeLink({ app }: { app: App }) {
  const { t } = useTranslation();

  useGoatCounterEvents();

  if (!app.sourceCode) {
    return null;
  }

  return (
    <ExternalLink
      className="download"
      href={app.sourceCode}
      title={t("app.sourceCode")}
      data-goatcounter-click={`/app/download${contribute(app) ? "?category=edit" : ""}`}
      data-goatcounter-title="Goes to a download page of an app."
      data-goatcounter-referrer={`https://osm-apps.org/app/${app.id}`}
    >
      <HugeiconsIcon
        icon={SourceCodeSquareIcon}
        strokeWidth={2}
        className="inline-block"
      />
    </ExternalLink>
  );
}
