"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import type { Gallery } from "@/lib/gallery";
import { GalleryFilter, type FilterOption } from "./GalleryFilter";
import { Lightbox } from "./Lightbox";

interface GalleryGridProps {
  gallery: Gallery;
}

/** Pattern of feature tiles so the grid has rhythm without cropping too hard. */
const feature = (position: number) => position % 7 === 0;

export function GalleryGrid({ gallery }: GalleryGridProps) {
  const [filter, setFilter] = useState("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRefs = useRef(new Map<number, HTMLButtonElement>());

  const options: FilterOption[] = useMemo(
    () => [
      { id: "all", label: "All", count: gallery.images.length },
      ...gallery.categories.map((category) => ({ id: category.id, label: category.label, count: category.count })),
    ],
    [gallery],
  );

  const visible = useMemo(
    () => (filter === "all" ? gallery.images : gallery.images.filter((image) => image.category === filter)),
    [filter, gallery.images],
  );

  const activeCategory = gallery.categories.find((category) => category.id === filter);

  const closeLightbox = () => {
    const image = openIndex === null ? undefined : visible[openIndex];
    setOpenIndex(null);
    if (image) triggerRefs.current.get(image.id)?.focus();
  };

  return (
    <section aria-labelledby="gallery-grid-title" className="wrap flex flex-col gap-10 py-16 lg:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 id="gallery-grid-title" className="font-serif text-4xl leading-tight text-forest md:text-5xl">
            {activeCategory?.heading ?? "Spaces, architecture and greenery"}
          </h2>
          <p className="text-lg leading-relaxed text-muted">
            {activeCategory?.text ?? "Browse the indoor and outdoor spaces of KSR Greens. Select an image to view it full screen."}
          </p>
        </div>
        <GalleryFilter
          options={options}
          active={filter}
          onChange={(id) => {
            setFilter(id);
            setOpenIndex(null);
          }}
        />
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} images
      </p>

      <ul className="grid grid-flow-dense auto-rows-[14rem] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[16rem] lg:grid-cols-3">
        {visible.map((image, position) => (
          <li
            key={`${filter}-${image.id}`}
            className={`animate-rise ${feature(position) ? "sm:col-span-2 sm:row-span-2" : ""}`}
            style={{ animationDelay: `${Math.min(position, 12) * 45}ms`, animationDuration: "0.7s" }}
          >
            <button
              ref={(node) => {
                if (node) triggerRefs.current.set(image.id, node);
                else triggerRefs.current.delete(image.id);
              }}
              type="button"
              onClick={() => setOpenIndex(position)}
              aria-label={`View larger: ${image.alt}`}
              className="tile group block h-full w-full cursor-zoom-in text-left"
            >
              <Image
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
                quality={70}
                sizes={feature(position) ? "(min-width: 1024px) 66vw, (min-width: 640px) 100vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                className="h-full w-full object-cover"
              />
              <span className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-[#12281d]/80 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="flex w-full items-end justify-between gap-3 text-cream">
                  <span className="text-sm font-medium leading-snug">{image.alt}</span>
                  <span aria-hidden="true" className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-cream text-forest">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                    </svg>
                  </span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox images={visible} index={openIndex} onIndexChange={setOpenIndex} onClose={closeLightbox} />
    </section>
  );
}
