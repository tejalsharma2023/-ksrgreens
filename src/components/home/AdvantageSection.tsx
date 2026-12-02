import { CountUp } from "@/components/common/CountUp";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { advantage } from "@/content/home";

export function AdvantageSection() {
  return (
    <section aria-labelledby="advantage-title" className="wrap pb-10 pt-28 lg:pt-36">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:items-end">
        <SectionHeading id="advantage-title" eyebrow={advantage.eyebrow} title={advantage.title} />
        <ul className="grid gap-4 sm:grid-cols-2">
          {advantage.stats.map((stat, index) => (
            <Reveal as="li" key={stat.label} delay={index * 100} className="rounded-[1.25rem] bg-sage p-6">
              <p className="font-serif text-7xl leading-none text-forest">
                <CountUp to={stat.value} />
              </p>
              <p className="mt-3 font-semibold text-forest">{stat.label}</p>
              <p className="mt-1 text-muted">{stat.text}</p>
            </Reveal>
          ))}
          <Reveal as="li" delay={300} className="flex flex-col justify-end rounded-[1.25rem] bg-forest p-6 text-cream">
            <p className="font-serif text-4xl leading-tight">{advantage.amenitiesCard.label}</p>
            <p className="mt-2 text-mist">{advantage.amenitiesCard.text}</p>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
