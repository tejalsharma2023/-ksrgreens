import { SectionHeading } from "@/components/common/SectionHeading";
import { amenities } from "@/content/home";
import { AmenityPanels } from "./AmenityPanels";

export function AmenitiesSection() {
  return (
    <section id="amenities" aria-labelledby="amenities-title" className="bg-sage py-24 lg:py-32">
      <div className="wrap flex flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="amenities-title" eyebrow={amenities.eyebrow} title={amenities.title} intro={amenities.intro} />
          <p className="max-w-xs text-muted">Select a panel to see what each space offers.</p>
        </div>
        <AmenityPanels groups={amenities.groups} />
      </div>
    </section>
  );
}
