import type { Metadata } from "next";
import { AboutCta } from "@/components/about/AboutCta";
import { AboutHero } from "@/components/about/AboutHero";
import { CompanyIntroduction } from "@/components/about/CompanyIntroduction";
import { PhilosophySection } from "@/components/about/PhilosophySection";
import { aboutPage } from "@/content/about";
import { getCompanyStory } from "@/lib/about";

export const metadata: Metadata = {
  title: { absolute: "About KSR Homes | KSR Greens" },
  description:
    "KSR Homes brings over four decades of construction experience to building homes sensitive to your needs. Learn the story and values behind KSR Greens, Miyapur.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About KSR Homes | KSR Greens",
    description: "Building homes sensitive to your needs, backed by over four decades of construction experience.",
    url: "/about",
    images: [{ url: aboutPage.images.hero.src, width: aboutPage.images.hero.width, height: aboutPage.images.hero.height, alt: aboutPage.images.hero.alt }],
  },
};

export default async function AboutPage() {
  const story = await getCompanyStory();
  return (
    <>
      <AboutHero />
      <CompanyIntroduction story={story} />
      <PhilosophySection />
      <AboutCta closing={story.closing} />
    </>
  );
}
