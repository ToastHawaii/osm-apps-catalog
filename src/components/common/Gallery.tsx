import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@components/ui/carousel";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
} from "@components/ui/sheet";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import type { AppGalleryImage } from "@app/app/useAppImages";

export function Gallery({
  images,
  appName,
}: {
  images: AppGalleryImage[];
  appName: string;
}) {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(0);

  return (
    <Sheet>
      <Carousel
        opts={{
          align: "start",
          slidesToScroll: "auto",
        }}
      >
        <CarouselContent role="list">
          {images.map((image, index) => (
            <CarouselItem key={image.url} className="basis-auto">
              <SheetTrigger asChild>
                <img
                  src={image.url}
                  alt={
                    image.description ||
                    t("app.screenshotAlt", { name: appName })
                  }
                  className="max-h-100 cursor-pointer rounded-md"
                  onClick={() => {
                    setCurrent(index);
                  }}
                />
              </SheetTrigger>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="-left-5.5" />
        <CarouselNext className="-right-5.5" />
      </Carousel>
      <SheetContent side="bottom" className="pt-14 pb-6 md:pt-14 md:pb-8">
        <SheetTitle className="sr-only">Images</SheetTitle>
        <Carousel
          opts={{
            align: "start",
            startIndex: current,
            dragFree: true,
          }}
        >
          <CarouselContent role="list" className="px-4 md:px-10">
            {images.map((image) => (
              <CarouselItem
                key={image.url}
                className="basis-auto content-center"
              >
                <figure className="mx-3 flex flex-col items-center gap-2 md:mx-5">
                  <img
                    src={image.url}
                    alt={
                      image.description ||
                      t("app.screenshotAlt", { name: appName })
                    }
                    className="max-h-[calc(100vh-210px)] max-w-[calc(100vw-40px)] rounded-md object-contain md:max-w-[calc(100vw-160px)]"
                  />
                  {image.description && (
                    <figcaption className="max-w-xl text-center text-sm text-foreground">
                      {image.description}
                    </figcaption>
                  )}
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>
      </SheetContent>
    </Sheet>
  );
}
