import type { Metadata } from "next";
import { AdvantageSection } from "@/components/home/AdvantageSection";
import { AmenitiesSection } from "@/components/home/AmenitiesSection";
import { ContactSection } from "@/components/home/ContactSection";
import { FaqSection } from "@/components/home/FaqSection";
import { GalleryTeaser } from "@/components/home/GalleryTeaser";
import { HeroSection } from "@/components/home/HeroSection";
import { LocationSection } from "@/components/home/LocationSection";
import { Marquee } from "@/components/home/Marquee";
import { ProjectOverview } from "@/components/home/ProjectOverview";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { faqs, homeImages } from "@/content/home";
import { site, siteUrl } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "KSR Greens | Premium Residential Living in Miyapur, Hyderabad" },
  description:
    "KSR Greens by KSR Homes: two residential towers, 30 floors, an 8-floor vertical clubhouse and a rooftop infinity pool in Miyapur, Hyderabad. Ready-to-move 3 BHK residences.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "KSR Greens | Premium Residential Living in Miyapur, Hyderabad",
    description: "Two residential towers, 30 floors and an exclusive 8-floor vertical clubhouse in Miyapur, Hyderabad.",
    url: "/",
    images: [{ url: homeImages.clubhouse.src, width: homeImages.clubhouse.width, height: homeImages.clubhouse.height, alt: homeImages.clubhouse.alt }],
  },
};

function StructuredData() {
  const url = siteUrl();
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: site.company,
      url,
      telephone: site.phoneDisplay.replace(/\s/g, ""),
      email: site.email,
      sameAs: site.social.map((item) => item.href),
    },
    {
      "@context": "https://schema.org",
      "@type": "ApartmentComplex",
      name: site.name,
      url,
      description: site.description,
      telephone: site.phoneDisplay.replace(/\s/g, ""),
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.line,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        postalCode: site.address.postalCode,
        addressCountry: site.address.country,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];
  return (
    <script
      type="application/ld+json"
      // JSON from our own typed content; "<" is escaped so it cannot close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <HeroSection />
      <Marquee />
      <AdvantageSection />
      <ProjectOverview />
      <AmenitiesSection />
      <LocationSection />
      <WhyChooseSection />
      <GalleryTeaser />
      <FaqSection />
      <ContactSection />
    </>
  );
}
