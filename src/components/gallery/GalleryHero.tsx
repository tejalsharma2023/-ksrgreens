import Image from "next/image";
import { galleryPage } from "@/content/gallery";

interface GalleryHeroProps {
  total: number;
}

export function GalleryHero({ total }: GalleryHeroProps) {
  const { hero } = galleryPage;
  return (
    <section aria-labelledby="gallery-title" className="wrap pt-6">
      <div className="relative isolate flex min-h-[26rem] items-end overflow-hidden rounded-[2rem] bg-forest md:min-h-[34rem]">
        <Image
          src={hero.image.src}
          width={hero.image.width}
          height={hero.image.height}
          alt={hero.image.alt}
          priority
          quality={80}
          sizes="(min-width: 1280px) 1200px, 100vw"
          className="absolute inset-0 -z-10 h-full w-full animate-ken object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#12281d]/90 via-[#12281d]/35 to-transparent" />
        <div className="flex w-full flex-wrap items-end justify-between gap-6 p-7 text-cream md:p-12">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="eyebrow animate-rise !text-mint">{hero.eyebrow}</p>
            <h1 id="gallery-title" className="animate-rise font-serif text-[3.25rem] leading-[0.98] [animation-delay:150ms] md:text-8xl">
              {hero.title}
            </h1>
            <p className="animate-rise text-lg leading-relaxed text-sage [animation-delay:300ms] md:text-xl">{hero.text}</p>
          </div>
          {total > 0 ? (
            <p className="animate-rise rounded-full bg-cream/15 px-5 py-2.5 text-sm font-semibold backdrop-blur-md [animation-delay:450ms]">
              {total} images
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
