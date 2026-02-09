"use client";

import {
  Carousel,
  CarouselPrevious,
  CarouselItem,
  CarouselContent,
  CarouselNext,
} from "@/components/ui/carousel";
import { useClickOutside } from "@/hooks/use-clickoutside";
import { useRef, useState } from "react";
import { BiX } from "react-icons/bi";
import Image from "next/image";

export default function ProductGallery({
  images,
  title,
}: {
  images: string[];
  title?: string;
}) {
  const [activeImage, setActiveImage] = useState(images?.[0] || "");
  const [show, setShow] = useState(false);
  const modalRef = useRef<HTMLElement>(null) as React.RefObject<HTMLElement>;

  useClickOutside(modalRef, () => setShow(false), show);

  if (!images || !images.length) {
    return (
      <div className="bg-muted text-muted-foreground flex h-60 w-full items-center justify-center rounded-md border">
        No images available
      </div>
    );
  }

  return (
    <div className="relative flex flex-wrap-reverse items-start gap-4 md:flex-nowrap">
      <div className="flex flex-wrap gap-2 md:flex-col md:gap-4">
        {images.slice(0, 6).map((img, index) => {
          const remaining = images.length - 6;
          const isLast = index === 5 && remaining > 0;
          return (
            <button
              type="button"
              key={img + index}
              onClick={() => {
                if (isLast) {
                  setActiveImage(images[5]);
                  setShow(true);
                } else {
                  setActiveImage(img);
                }
              }}
              className={`bg-secondary relative h-12 w-12 cursor-pointer overflow-hidden rounded-md border sm:h-14 sm:w-14 md:h-16 md:w-16 ${activeImage === img && !isLast ? "ring-primary ring-2" : ""
                }`}
              aria-label={
                isLast
                  ? `Show ${remaining} more images`
                  : `Show image ${index + 1}`
              }
            >
              <Image
                src={img}
                alt={
                  isLast
                    ? `${title ? title : "Product"} thumbnail ${index + 1}, plus ${remaining} more`
                    : `${title ? title : "Product"} thumbnail ${index + 1}`
                }
                className="h-full w-full object-cover"
                fill
                sizes="(max-width: 768px) 56px, (max-width: 1024px) 64px, 64px"
                style={{ objectFit: "cover" }}
                loading="lazy"
              />
              {isLast && (
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/50 text-sm font-semibold text-white"
                  style={{ pointerEvents: "none" }}
                >
                  +{remaining}
                </div>
              )}
            </button>
          );
        })}
      </div>
      <div
        onClick={() => setShow(true)}
        className="group relative aspect-square max-h-120 min-h-82 w-full cursor-pointer overflow-hidden rounded-lg border md:min-h-110"
        aria-label="Enlarge image"
        tabIndex={0}
        role="button"
      >
        <Image
          src={activeImage}
          alt={title ?? ""}
          fill
          sizes="(max-width: 768px) 100vw, 512px"
          className="h-full w-full object-cover transition group-hover:scale-102"
          style={{ objectFit: "cover" }}
          priority
        />
        <span className="absolute right-2 bottom-2 rounded bg-black/60 px-2 py-0.5 text-xs text-white opacity-0 transition group-hover:opacity-100">
          Click to enlarge
        </span>
      </div>
      {show && activeImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="relative flex w-full max-w-4xl items-center justify-center">
            <div
              ref={modalRef as React.RefObject<HTMLDivElement>}
              className="w-full"
            >
              <Carousel
                opts={{
                  align: "center",
                  loop: true,
                  startIndex:
                    images.findIndex((img) => img === activeImage) || 0,
                }}
                className="w-full"
              >
                <CarouselContent>
                  {images.map((img, idx) => (
                    <CarouselItem
                      key={img + idx}
                      className="flex items-center justify-center"
                    >
                      <div className="h-full max-h-[600px]">
                        <img
                          src={img}
                          alt={`${title ? title : "Product"} enlarged ${idx + 1}`}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="ml-8" />
                <CarouselNext className="mr-8" />
              </Carousel>
            </div>
          </div>
          <button
            onClick={(e) => setShow(false)}
            className="absolute top-10 right-6 z-10 cursor-pointer rounded-full bg-white p-2"
          >
            <BiX size={26} />
          </button>
        </div>
      )}
    </div>
  );
}
