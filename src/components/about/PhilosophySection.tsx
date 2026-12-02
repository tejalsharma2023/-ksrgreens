import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { aboutPage } from "@/content/about";

export function PhilosophySection() {
  const { philosophy, commitment, project, images } = aboutPage;
  return (
    <>
      <section aria-labelledby="philosophy-title" className="bg-sage py-24 lg:py-32">
        <div className="wrap flex flex-col gap-14">
          <SectionHeading id="philosophy-title" eyebrow={philosophy.eyebrow} title={philosophy.title} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {philosophy.points.map((point, index) => (
              <Reveal as="li" key={point.title} delay={index * 110} className="group flex flex-col gap-4 rounded-[1.375rem] bg-white p-7 transition-transform duration-500 hover:-translate-y-2">
                <span
                  aria-hidden="true"
                  className="h-10 w-10 rounded-[0_100%_0_100%] bg-green transition-transform duration-500 group-hover:rotate-12"
                />
                <h3 className="font-serif text-3xl leading-tight text-forest">{point.title}</h3>
                <p className="leading-relaxed text-muted">{point.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="commitment-title" className="bg-forest py-24 text-cream lg:py-32">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <SectionHeading id="commitment-title" eyebrow={commitment.eyebrow} title={commitment.title} intro={commitment.intro} tone="dark" />
            <ol className="border-t border-green">
              {commitment.values.map((value, index) => (
                <Reveal as="li" key={value} delay={index * 100} className="flex items-baseline gap-6 border-b border-green py-5 transition-[padding] duration-300 hover:pl-3">
                  <span aria-hidden="true" className="font-serif text-2xl text-mint">
                    0{index + 1}
                  </span>
                  <span className="font-serif text-3xl md:text-4xl">{value}</span>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal className="tile h-[26rem] !bg-green lg:h-[34rem]">
            <Image src={images.lifestyle.src} width={images.lifestyle.width} height={images.lifestyle.height} alt={images.lifestyle.alt} quality={70} sizes="(min-width: 1024px) 48vw, 100vw" className="h-full w-full object-cover" />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="project-title" className="wrap grid items-center gap-12 py-24 lg:grid-cols-[1.1fr_1fr] lg:py-32">
        <Reveal className="tile h-80 sm:h-[28rem]">
          <Image src={images.gardens.src} width={images.gardens.width} height={images.gardens.height} alt={images.gardens.alt} quality={70} sizes="(min-width: 1024px) 52vw, 100vw" className="h-full w-full object-cover" />
        </Reveal>
        <div className="flex flex-col gap-6">
          <p className="eyebrow">{project.eyebrow}</p>
          <h2 id="project-title" className="font-serif text-[2.5rem] leading-[1.02] text-forest md:text-6xl">
            {project.title}
          </h2>
          <p className="text-lg leading-relaxed text-muted">{project.text}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="btn btn-fill">
              Explore KSR Greens <span aria-hidden="true">→</span>
            </Link>
            <Link href="/gallery" className="btn btn-line">
              View Gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
