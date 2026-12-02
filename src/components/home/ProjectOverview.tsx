import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/common/Reveal";
import { aboutProject } from "@/content/home";

export function ProjectOverview() {
  const [tall, top, bottom] = aboutProject.images;

  return (
    <section
      id="about-ksr-greens"
      aria-labelledby="about-ksr-greens-title"
      className="wrap grid items-center gap-16 py-24 lg:grid-cols-2 lg:gap-20 lg:py-32"
    >
      <Reveal className="flex flex-col gap-6">
        <p className="eyebrow">{aboutProject.eyebrow}</p>
        <h2 id="about-ksr-greens-title" className="font-serif text-[2.5rem] leading-[1.02] text-forest md:text-6xl lg:text-[4.5rem]">
          {aboutProject.title[0]} <em className="text-green">{aboutProject.title[1]}</em>
        </h2>
        {aboutProject.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-lg leading-relaxed text-muted">
            {paragraph}
          </p>
        ))}
        <Link href={aboutProject.cta.href} className="btn btn-line self-start">
          {aboutProject.cta.label} <span aria-hidden="true">→</span>
        </Link>
      </Reveal>

      <div className="grid grid-cols-2 gap-4">
        <div className="tile mt-16 h-[26rem] animate-wipe sm:h-[32rem]">
          <Image src={tall.src} width={tall.width} height={tall.height} alt={tall.alt} quality={70} sizes="(min-width: 1024px) 24vw, 46vw" className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-col gap-4">
          <Reveal className="tile h-56 sm:h-72">
            <Image src={top.src} width={top.width} height={top.height} alt={top.alt} quality={70} sizes="(min-width: 1024px) 24vw, 46vw" className="h-full w-full object-cover" />
          </Reveal>
          <Reveal delay={150} className="tile h-48 sm:h-64">
            <Image src={bottom.src} width={bottom.width} height={bottom.height} alt={bottom.alt} quality={70} sizes="(min-width: 1024px) 24vw, 46vw" className="h-full w-full object-cover" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
