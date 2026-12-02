import Image from "next/image";
import { CountUp } from "@/components/common/CountUp";
import { hero } from "@/content/home";
import { keyFacts } from "@/content/site";

export function HeroSection() {
  const [first, ...overlays] = hero.slides;

  return (
    <section aria-labelledby="hero-title" className="wrap grid items-center gap-14 pb-20 pt-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24 lg:pt-10">
      <div className="flex flex-col gap-7">
        <p className="eyebrow animate-rise">
          {hero.eyebrow} · {hero.projectName}
        </p>
        <h1 id="hero-title" className="animate-rise font-serif text-[3.25rem] leading-[0.98] text-forest [animation-delay:150ms] sm:text-7xl xl:text-[6.5rem]">
          {hero.headline[0]} <em className="text-green">{hero.headline[1]}</em>
        </h1>
        <p className="max-w-xl animate-rise text-lg leading-relaxed text-muted [animation-delay:300ms]">{hero.body}</p>

        <ul aria-label="Key facts" className="flex animate-rise flex-wrap gap-2.5 [animation-delay:450ms]">
          <li className="chip">{keyFacts.status}</li>
          <li className="chip">
            {keyFacts.configuration} · {keyFacts.sizeRange}
          </li>
          <li className="chip">Starting at {keyFacts.startingPrice}</li>
        </ul>

        <div className="flex animate-rise flex-wrap gap-3.5 [animation-delay:600ms]">
          <a href={hero.primaryCta.href} className="btn btn-fill">
            {hero.primaryCta.label} <span aria-hidden="true">→</span>
          </a>
          <a href={hero.secondaryCta.href} className="btn btn-line">
            {hero.secondaryCta.label} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div className="relative min-h-[30rem] sm:min-h-[38rem] lg:min-h-[42rem]">
        <div aria-hidden="true" className="absolute -right-6 -top-6 h-44 w-44 animate-sun rounded-full bg-sun sm:h-56 sm:w-56" />
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="absolute left-0 top-2 h-24 w-24 animate-spin-slow sm:h-28 sm:w-28"
        >
          <circle cx="60" cy="60" r="52" fill="none" stroke="#315D45" strokeWidth="1.5" strokeDasharray="3 9" />
        </svg>

        <div className="absolute inset-y-0 left-[6%] right-0 overflow-hidden rounded-t-[20rem] rounded-b-[1.75rem] bg-sage">
          <Image
            src={first.src}
            width={first.width}
            height={first.height}
            alt={first.alt}
            priority
            quality={80}
            sizes="(min-width: 1024px) 48vw, 94vw"
            className="absolute inset-0 h-full w-full animate-ken object-cover"
          />
          {overlays.map((slide, index) => (
            <Image
              key={slide.src}
              src={slide.src}
              width={slide.width}
              height={slide.height}
              alt={slide.alt}
              quality={80}
              sizes="(min-width: 1024px) 48vw, 94vw"
              className="absolute inset-0 h-full w-full animate-slide-fade object-cover"
              style={{ animationDelay: `${(index + 1) * 6}s` }}
            />
          ))}
        </div>

        <div className="absolute bottom-10 left-0 flex animate-bob flex-col gap-1 rounded-[1.25rem] bg-white px-6 py-5 shadow-[0_24px_50px_-20px_rgba(24,59,42,0.45)]">
          <span className="font-serif text-6xl leading-none text-forest">
            <CountUp to={keyFacts.floors} />
          </span>
          <span className="text-sm font-semibold text-muted">floors of elevated living</span>
        </div>

        <div className="absolute -right-2 top-48 hidden animate-bob-slow flex-col gap-1 rounded-[1.25rem] bg-forest px-6 py-5 text-cream sm:flex">
          <span className="font-serif text-4xl leading-none">
            <CountUp to={keyFacts.clubhouseFloors} pad={false} /> floors
          </span>
          <span className="text-sm font-semibold text-mist">of vertical clubhouse</span>
        </div>
      </div>

      <div className="lg:col-span-2">
        <h2 className="sr-only">{hero.highlightsTitle}</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {hero.highlights.map((item, index) => (
            <li
              key={item}
              className="flex animate-rise items-center gap-4 rounded-2xl border border-sage-deep bg-white/60 px-5 py-4 font-semibold text-forest"
              style={{ animationDelay: `${700 + index * 120}ms` }}
            >
              <span aria-hidden="true" className="font-serif text-2xl text-green">
                0{index + 1}
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
