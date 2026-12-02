"use client";

import Image from "next/image";
import { useState } from "react";
import type { AmenityGroup } from "@/content/home";

interface AmenityPanelsProps {
  groups: AmenityGroup[];
}

/** Four image panels; the selected one widens and lists its amenities. */
export function AmenityPanels({ groups }: AmenityPanelsProps) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-4 lg:h-[36rem] lg:flex-row">
      {groups.map((group, index) => {
        const open = index === active;
        const panelId = `amenity-panel-${index}`;
        return (
          <div
            key={group.title}
            className={`relative overflow-hidden rounded-[1.625rem] bg-forest text-white transition-[flex-grow,height] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
              open ? "h-[34rem] lg:h-auto lg:grow-[3.4]" : "h-40 lg:h-auto lg:grow"
            } lg:basis-0`}
          >
            <Image
              src={group.image.src}
              width={group.image.width}
              height={group.image.height}
              alt={group.image.alt}
              quality={70}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-1000 ${open ? "scale-105 opacity-90" : "opacity-60"}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12281d] via-[#12281d]/70 to-transparent" />

            <button
              type="button"
              onClick={() => setActive(index)}
              aria-expanded={open}
              aria-controls={panelId}
              className="absolute inset-0 z-10 flex cursor-pointer flex-col justify-end p-6 text-left lg:p-7"
            >
              <span className="text-[0.8125rem] font-bold tracking-[0.18em] text-mist">{group.number}</span>
              <span className={`mt-2 font-serif leading-[1.05] ${open ? "text-4xl" : "text-2xl lg:text-[1.6rem]"}`}>{group.title}</span>
              {open ? <span className="sr-only">(selected)</span> : null}
            </button>

            <div
              id={panelId}
              hidden={!open}
              className="pointer-events-none absolute inset-x-0 top-0 z-20 animate-rise flex-col gap-3 p-6 [&:not([hidden])]:flex lg:p-7"
            >
              <p className="font-serif text-2xl italic text-sun">{group.tagline}</p>
              <p className="max-w-md text-sm leading-relaxed text-sage">{group.text}</p>
              <ul className="mt-1 flex max-w-lg flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-full bg-white/15 px-3 py-1.5 text-sm backdrop-blur-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
