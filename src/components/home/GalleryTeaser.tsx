import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { galleryTeaser } from "@/content/home";

const layout = ["sm:row-span-2", "", "", "sm:row-span-2", "", ""];

export function GalleryTeaser() {
  return (
    <section aria-labelledby="gallery-teaser-title" className="wrap flex flex-col gap-12 py-24 lg:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading id="gallery-teaser-title" eyebrow={galleryTeaser.eyebrow} title={galleryTeaser.title} intro={galleryTeaser.intro} />
        <Link href={galleryTeaser.cta.href} className="btn btn-fill">
          {galleryTeaser.cta.label} <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="grid auto-rows-[13rem] gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[14rem]">
        {galleryTeaser.images.map((image, index) => (
          <Reveal key={image.src} delay={(index % 4) * 90} className={`tile ${layout[index] ?? ""}`}>
            <Link href="/gallery" aria-label={`${image.alt} — open the gallery`} className="block h-full">
              <Image
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
                quality={70}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="h-full w-full object-cover"
              />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
