import Image from "next/image";
import { Reveal } from "@/components/common/Reveal";
import { location } from "@/content/home";
import { site } from "@/content/site";
import locationMap from "../../../public/images/location-map.jpg";

export function LocationSection() {
  return (
    <section id="location" aria-labelledby="location-title" className="wrap grid items-center gap-16 py-24 lg:grid-cols-2 lg:py-32">
      <Reveal className="order-2 lg:order-1">
        <div className="tile animate-bob-slow border border-sage-deep [animation-duration:9s]">
          <Image
            src={locationMap}
            alt="Map of approximate travel times from KSR Greens: Miyapur Metro Station 5 minutes, supermarkets 8, hospitals 10, international schools 12, shopping malls 12, HITEC City 15 and ORR access 20 minutes"
            quality={80}
            sizes="(min-width: 1024px) 48vw, 100vw"
            placeholder="blur"
            className="h-auto w-full"
          />
        </div>
        <p className="mt-4 text-sm text-subtle">{site.addressText}</p>
      </Reveal>

      <div className="order-1 flex flex-col gap-6 lg:order-2">
        <p className="eyebrow">{location.eyebrow}</p>
        <h2 id="location-title" className="font-serif text-[2.5rem] leading-[1.02] text-forest md:text-6xl lg:text-[4.5rem]">
          {location.title}
        </h2>
        {location.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-lg leading-relaxed text-muted">
            {paragraph}
          </p>
        ))}

        <h3 className="sr-only">Approximate travel times</h3>
        <ul className="border-t border-sage-deep">
          {location.travelTimes.map((stop) => (
            <li
              key={stop.place}
              className="flex items-baseline justify-between gap-4 border-b border-sage-deep py-4 transition-[padding,background-color] duration-300 hover:bg-sage hover:px-4"
            >
              <span className="font-medium">{stop.place}</span>
              <span className="whitespace-nowrap font-serif text-3xl text-green">{stop.minutes} min</span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-subtle">{location.travelNote}</p>

        <h3 className="mt-2 font-semibold text-forest">{location.highlightsTitle}</h3>
        <ul className="flex flex-wrap gap-2">
          {location.highlights.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>

        <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line mt-2 self-start">
          {location.cta} <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
