import Link from "next/link";
import { aboutPage } from "@/content/about";
import { enquireHref, site } from "@/content/site";

interface AboutCtaProps {
  closing: string;
}

export function AboutCta({ closing }: AboutCtaProps) {
  return (
    <section aria-labelledby="about-cta-title" className="wrap pb-24 lg:pb-32">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-sage px-6 py-16 text-center md:px-16 md:py-24">
        <div aria-hidden="true" className="absolute -left-16 -top-16 h-56 w-56 animate-sun rounded-full bg-sun" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6">
          <p className="eyebrow">Get in touch</p>
          <h2 id="about-cta-title" className="font-serif text-[2.75rem] leading-none text-forest md:text-7xl">
            {aboutPage.cta.title}
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-muted">{closing}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href={enquireHref} className="btn btn-fill">
              Enquire Now <span aria-hidden="true">→</span>
            </Link>
            <a href={site.phoneHref} className="btn btn-line">
              Call {site.phoneDisplay}
            </a>
            <a href={site.emailHref} className="btn btn-line">
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
