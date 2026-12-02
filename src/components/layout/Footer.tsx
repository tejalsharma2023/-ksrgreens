import Image from "next/image";
import Link from "next/link";
import { brandImages, disclaimer, navigation, site } from "@/content/site";

const quickLinks = [
  ...navigation,
  { label: "Amenities", href: "/#amenities" },
  { label: "Location", href: "/#location" },
  { label: "FAQs", href: "/#faqs" },
  { label: "Contact Us", href: "/#enquire" },
];

export function Footer() {
  return (
    <footer className="bg-forest text-sage">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr]">
        <div className="flex flex-col gap-4">
          <Image
            src={brandImages.logoWhite.src}
            width={brandImages.logoWhite.width}
            height={brandImages.logoWhite.height}
            alt={brandImages.logoWhite.alt}
            quality={80}
            sizes="160px"
            className="h-20 w-auto self-start"
          />
          <p className="font-serif text-2xl text-cream">{site.company}</p>
          <p className="max-w-sm leading-relaxed">{site.tagline}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-sm">
            {site.social.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-cream underline-offset-4 hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-3">
          <p className="text-[0.8125rem] font-bold uppercase tracking-[0.16em] text-mint">Quick links</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
            {quickLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-cream underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-3">
          <p className="text-[0.8125rem] font-bold uppercase tracking-[0.16em] text-mint">Contact us</p>
          <a href={site.phoneHref} className="text-cream underline-offset-4 hover:underline">
            {site.phoneDisplay}
          </a>
          <a href={site.emailHref} className="text-cream underline-offset-4 hover:underline">
            {site.email}
          </a>
          <address className="not-italic leading-relaxed">{site.addressText}</address>
        </div>
      </div>

      <div className="wrap">
        <details className="group border-t border-green py-6 text-sm text-mist">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-cream">
            Disclaimer
            <span aria-hidden="true" className="text-xl transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <div className="flex max-w-4xl flex-col gap-3 pt-3 leading-relaxed">
            {disclaimer.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </details>
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-green py-6 text-sm text-mist">
          <span>© 2026 {site.company}. All Rights Reserved.</span>
          <a href={site.privacyPolicyUrl} className="text-mist underline-offset-4 hover:underline">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
