import Image from "next/image";
import { Reveal } from "@/components/common/Reveal";
import { aboutPage } from "@/content/about";
import type { CompanyStory } from "@/lib/about";

interface CompanyIntroductionProps {
  story: CompanyStory;
}

export function CompanyIntroduction({ story }: CompanyIntroductionProps) {
  const { story: storyImage, detail } = aboutPage.images;
  return (
    <section aria-labelledby="company-title" className="wrap grid items-start gap-14 py-24 lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:py-32">
      <div className="grid grid-cols-2 gap-4 lg:sticky lg:top-28">
        <Reveal className="tile col-span-2 h-72 sm:h-96">
          <Image src={storyImage.src} width={storyImage.width} height={storyImage.height} alt={storyImage.alt} quality={70} sizes="(min-width: 1024px) 45vw, 100vw" className="h-full w-full object-cover" />
        </Reveal>
        <Reveal delay={120} className="tile h-48 sm:h-60">
          <Image src={detail.src} width={detail.width} height={detail.height} alt={detail.alt} quality={70} sizes="(min-width: 1024px) 22vw, 50vw" className="h-full w-full object-cover" />
        </Reveal>
        <Reveal delay={220} className="flex flex-col justify-end rounded-[1.375rem] bg-forest p-6 text-cream">
          <p className="font-serif text-3xl leading-tight">KSR Homes.</p>
          <p className="mt-2 text-mist">Building homes sensitive to your needs!</p>
        </Reveal>
      </div>

      <div className="flex flex-col gap-6">
        <p className="eyebrow">Who we are</p>
        <h2 id="company-title" className="font-serif text-[2.5rem] leading-[1.02] text-forest md:text-6xl">
          {story.heading}
        </h2>
        {story.paragraphs.map((paragraph, index) => (
          <Reveal key={paragraph.slice(0, 40)} delay={index * 100}>
            <p className={index === 0 ? "text-xl leading-relaxed text-ink" : "text-lg leading-relaxed text-muted"}>{paragraph}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
