"use client";

import Image from "next/image";
import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";
import type { GalleryImage } from "@/lib/gallery";

interface LightboxProps {
  images: GalleryImage[];
  index: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

/**
 * Full-screen viewer built on the native <dialog> element, which provides the
 * focus trap, Escape-to-close and an inert page behind it.
 */
export function Lightbox({ images, index, onIndexChange, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerStart = useRef<number | null>(null);
  const open = index !== null && images[index] !== undefined;
  const image = open ? images[index] : undefined;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  if (images.length === 0) return null;

  const total = images.length;
  const go = (step: number) => {
    if (index === null) return;
    onIndexChange((index + step + total) % total);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  };

  const onPointerDown = (event: PointerEvent) => {
    pointerStart.current = event.clientX;
  };
  const onPointerUp = (event: PointerEvent) => {
    if (pointerStart.current === null) return;
    const delta = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1);
  };

  const neighbours = index === null ? [] : [images[(index + 1) % total], images[(index - 1 + total) % total]];

  return (
    <dialog
      ref={dialogRef}
      aria-label="Image viewer"
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-cream backdrop:bg-[#0c1a12]/95 backdrop:backdrop-blur-sm"
    >
      {image ? (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-8">
            <p aria-live="polite" className="text-sm font-semibold text-mist">
              {index! + 1} / {total}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image viewer"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-2xl transition-colors hover:bg-white/20"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <figure
            className="relative flex min-h-0 flex-1 touch-pan-y select-none items-center justify-center px-2 md:px-24"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onClick={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
          >
            <Image
              key={image.id}
              src={image.src}
              width={image.width}
              height={image.height}
              alt={image.alt}
              quality={80}
              sizes="100vw"
              className="max-h-full w-auto max-w-full animate-rise rounded-xl object-contain [animation-duration:0.45s]"
              draggable={false}
            />
            {/* Warm the cache for the neighbours so arrows feel instant. */}
            {neighbours.map((neighbour) =>
              neighbour && neighbour.id !== image.id ? (
                <Image
                  key={`pre-${neighbour.id}`}
                  src={neighbour.src}
                  width={neighbour.width}
                  height={neighbour.height}
                  alt=""
                  aria-hidden="true"
                  quality={80}
                  sizes="100vw"
                  className="pointer-events-none absolute h-px w-px opacity-0"
                />
              ) : null,
            )}

            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/25 md:left-6 md:h-14 md:w-14"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/25 md:right-6 md:h-14 md:w-14"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </figure>

          <figcaption className="px-4 pb-6 pt-3 text-center text-base text-sage md:px-8">
            <span className="mr-2 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-mint">
              {image.category}
            </span>
            {image.alt}
          </figcaption>
        </div>
      ) : null}
    </dialog>
  );
}
