import type { Metadata } from "next";
import Link from "next/link";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { GalleryHero } from "@/components/gallery/GalleryHero";
import { galleryPage } from "@/content/gallery";
import { enquireHref, site } from "@/content/site";
import { getGallery } from "@/lib/gallery";

export const metadata: Metadata = {
  title: { absolute: "KSR Greens Gallery | Indoor and Outdoor Spaces" },
  description:
    "Explore KSR Greens: the vertical clubhouse, rooftop infinity pool, gym, mini theatre, forest columns and landscaped gardens, in indoor and outdoor views.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "KSR Greens Gallery | Indoor and Outdoor Spaces",
    description: "Discover the spaces, architecture and greenery that define KSR Greens.",
    url: "/gallery",
    images: [
      {
        url: galleryPage.hero.image.src,
        width: galleryPage.hero.image.width,
        height: galleryPage.hero.image.height,
        alt: galleryPage.hero.image.alt,
      },
    ],
  },
};

export default async function GalleryPage() {
  const gallery = await getGallery();
  const empty = gallery.images.length === 0;

  return (
    <>
      <GalleryHero total={gallery.images.length} />

      {empty ? (
        <section className="wrap flex flex-col items-start gap-5 py-24">
          <h2 className="font-serif text-4xl text-forest">The gallery is taking a moment to load.</h2>
          <p className="max-w-xl text-lg text-muted">
            We couldn’t load the project images just now. Please try again shortly, or contact our team for the brochure.
          </p>
          <a href={site.phoneHref} className="btn btn-fill">
            Call {site.phoneDisplay}
          </a>
        </section>
      ) : (
        <GalleryGrid gallery={gallery} />
      )}

      <section className="wrap pb-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-sage p-8 md:flex-row md:items-center md:p-12">
          <div>
            <p className="font-serif text-3xl text-forest md:text-4xl">Like what you see?</p>
            <p className="mt-2 text-muted">Book a site visit and experience KSR Greens in person.</p>
            <p className="mt-3 text-sm text-subtle">{galleryPage.note}</p>
          </div>
          <Link href={enquireHref} className="btn btn-fill">
            Book a Site Visit <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
