import React from "react";
import { useTranslation } from "react-i18next";

import { DownloadSlide } from "@app/app/download/DownloadSlide";
import {
  getDownloadAvailability,
  isWebApp,
} from "@app/app/download/availability";
import { DrawerDialog } from "@components/common/DrawerDialog";
import { Button } from "@components/ui/button";
import { App } from "@shared/data/App";

export function Download({ app }: { app: App }) {
  const { t } = useTranslation();
  const [open, setOpen] = React.useState(false);
  const availability = getDownloadAvailability(app);
  const triggerLabel =
    availability === "web-only"
      ? t(
          isWebApp(app)
            ? "app.download.action.openWebApp"
            : "app.download.action.visitWebsite",
        )
      : availability === "store-only"
        ? t("app.download.action.downloadApp")
        : availability === "combined"
          ? t("app.download.action.visitOrDownload")
          : availability === "repository-only"
            ? t("app.download.action.viewSource")
            : t("app.download.button");

  return (
    <DrawerDialog
      size="lg"
      trigger={<Button>{triggerLabel}</Button>}
      title={app.name}
      description={t("app.download.downloadSlide.description")}
      onOpenChange={setOpen}
      open={open}
    >
      <DownloadSlide app={app} onDownloadClick={() => setOpen(false)} />
    </DrawerDialog>
  );
}
