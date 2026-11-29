import { isImage } from "@lib/utils/isImage";
import { setWidthOnMediaWikiUrls } from "@app/ui/lib/addWidthToMediaWikiUrls";
import { isLikelyLogo } from "@lib/utils/isLikelyLogo";
import { App } from "@shared/data/App";
import { useState, useEffect } from "react";

const CommonsThumbnailWidth = 1280;

export interface AppGalleryImage {
  url: string;
  description?: string;
}

interface CommonsFilePage {
  title: string;
  imageinfo?: { extmetadata?: Record<string, { value?: string }> }[];
}

function commonsImageDescription(page: CommonsFilePage): string | undefined {
  const metadata = page.imageinfo?.[0]?.extmetadata;
  const html = metadata?.ImageDescription?.value || metadata?.ObjectName?.value;
  if (!html) return undefined;
  // The Commons description can contain markup. Treat it as text, never render
  // its HTML into the page.
  const parsed = new DOMParser().parseFromString(html, "text/html");
  parsed
    .querySelectorAll("script, style, iframe, svg")
    .forEach((node) => node.remove());
  const description = parsed.body.textContent?.replace(/\s+/g, " ").trim();
  return description ? description.slice(0, 300) : undefined;
}

function toCommonsSpecialFilePath(title: string) {
  const fileName = title.replace(/^File:/i, "").replace(/ /g, "_");

  return (
    "https://commons.wikimedia.org/wiki/Special:FilePath/" +
    encodeURIComponent(fileName) +
    `?width=${CommonsThumbnailWidth}`
  );
}

export function useAppImages(app: App) {
  const [images, setImages] = useState<AppGalleryImage[]>([]);

  async function processImages(imageUrls: AppGalleryImage[]) {
    const validImages = await Promise.all(
      imageUrls.map(async (image) => {
        try {
          const file = await isImage(image.url);

          if (!file || file.width < 50 || file.height < 50) {
            return undefined;
          }

          return image;
        } catch {
          return undefined;
        }
      }),
    );

    setImages((currentImages) => {
      const byFileName = new Map<string, AppGalleryImage>();
      for (const image of [
        ...currentImages,
        ...validImages.filter((image): image is AppGalleryImage => !!image),
      ]) {
        const fileName = image.url
          .substring(image.url.lastIndexOf("/") + 1)
          .replaceAll("%20", " ")
          .replaceAll("_", " ")
          .replaceAll("-", " ");
        const existing = byFileName.get(fileName);
        if (!existing || (!existing.description && image.description)) {
          byFileName.set(
            fileName,
            existing ? { ...existing, description: image.description } : image,
          );
        }
      }
      return [...byFileName.values()];
    });
  }

  useEffect(() => {
    processImages(
      setWidthOnMediaWikiUrls(
        app.images.filter((i) => !isLikelyLogo(i)),
        1280,
      ).map((url) => ({ url })),
    );
  }, [app.images]);

  // Load Wikimedia Commons images
  useEffect(() => {
    let cancelled = false;

    (async function () {
      if (!app.commons || app.commons.length === 0) {
        return;
      }

      const commonsImages = (
        await Promise.all(
          app.commons.map(async (c) => {
            // Find subcategory containing screenshots
            const categoryParams = new URLSearchParams({
              action: "query",
              format: "json",
              list: "categorymembers",
              cmtitle: `Category:${c}`,
              cmtype: "subcat",
              cmlimit: "max",
              origin: "*",
            });

            const categoryResponse = await fetch(
              `https://commons.wikimedia.org/w/api.php?${categoryParams}`,
            );

            const categoryData: {
              query?: { categorymembers?: { title: string }[] };
            } = await categoryResponse.json();

            const category = categoryData.query?.categorymembers?.find((m) =>
              m.title.toUpperCase().includes("SCREENSHOT"),
            )?.title;

            // Load files from screenshot subcategory or original category
            const fileParams = new URLSearchParams({
              action: "query",
              format: "json",
              generator: "categorymembers",
              gcmtitle: category || `Category:${c}`,
              gcmlimit: "8",
              gcmtype: "file",
              prop: "imageinfo",
              iiprop: "url|extmetadata",
              origin: "*",
            });

            const fileResponse = await fetch(
              `https://commons.wikimedia.org/w/api.php?${fileParams}`,
            );

            const fileData: {
              query?: { pages?: Record<string, CommonsFilePage> };
            } = await fileResponse.json();

            return Object.values(fileData.query?.pages || {}).map((page) => ({
              url: toCommonsSpecialFilePath(page.title),
              description: commonsImageDescription(page),
            }));
          }),
        )
      )
        .flat()
        .filter((image) => !isLikelyLogo(image.url));

      if (!cancelled) {
        await processImages(commonsImages);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [app.commons]);

  return images;
}
