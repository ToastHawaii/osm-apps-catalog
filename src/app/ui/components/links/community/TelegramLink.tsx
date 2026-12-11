import React from "react";
import { useTranslation } from "react-i18next";
import { HugeiconsIcon } from "@hugeicons/react";
import { TelegramIcon } from "@hugeicons/core-free-icons";

import { App } from "@shared/data/App";
import { useGoatCounterEvents } from "../../../../../hooks/useGoatCounterEvents";
import { ExternalLink } from "@components/common/ExternalLink";
import { getTelegram } from "@shared/utils/links/getTelegram";

export function TelegramLink({ app }: { app: App }) {
  const { t } = useTranslation();

  useGoatCounterEvents();

  const link = getTelegram(app.community.telegram);

  if (!link) {
    return null;
  }

  return (
    <ExternalLink
      className="community"
      href={link}
      title={t("app.community.telegram")}
      data-goatcounter-click="/app/community"
      data-goatcounter-title="Follows a community link of an app."
      data-goatcounter-referrer={`https://osm-apps.org/app/${app.id}`}
    >
      <HugeiconsIcon
        icon={TelegramIcon}
        strokeWidth={2}
        className="inline-block"
      />
    </ExternalLink>
  );
}
