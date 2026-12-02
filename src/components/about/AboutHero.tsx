import Image from "next/image";
import { aboutPage } from "@/content/about";

export function AboutHero() {
  const { hero, images } = aboutPage;
  return (
    <section aria-labelledby="about-title" className="wrap grid items-center gap-12 pb-16 pt-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:pb-24 lg:pt-12">
      <div className="flex flex-col gap-6">
        <p className="eyebrow animate-rise">{hero.eyebrow}</p>
        <h1 id="about-title" className="animate-rise font-serif text-[3.25rem] leading-[0.98] text-forest [animation-delay:150ms] sm:text-7xl xl:text-8xl">
          {hero.title}
        </h1>
        <p className="animate-rise font-serif text-3xl italic text-green [animation-delay:300ms] md:text-4xl">{hero.tagline}</p>
        <p className="max-w-xl animate-rise text-lg leading-relaxed text-muted [animation-delay:450ms]">{hero.intro}</p>
      </div>
      <div className="relative">
        <div aria-hidden="true" className="absolute -right-4 -top-8 h-40 w-40 animate-sun rounded-full bg-sun" />
        <div className="relative h-[24rem] animate-wipe overflow-hidden rounded-t-[16rem] rounded-b-[1.75rem] bg-sage sm:h-[32rem]">
          <Image
            src={images.hero.src}
            width={images.hero.width}
            height={images.hero.height}
            alt={images.hero.alt}
            priority
            quality={80}
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="h-full w-full animate-ken object-cover"
          />
        </div>
        <div className="absolute -bottom-6 left-4 animate-bob rounded-[1.25rem] bg-white px-6 py-5 shadow-[0_24px_50px_-20px_rgba(24,59,42,0.45)]">
          <p className="font-serif text-3xl leading-none text-forest">Over four decades</p>
          <p className="mt-1 text-sm font-semibold text-muted">of construction experience</p>
        </div>
      </div>
    </section>
  );
}
