import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { whyChoose } from "@/content/home";

export function WhyChooseSection() {
  return (
    <section aria-labelledby="why-title" className="bg-forest py-24 text-cream lg:py-32">
      <div className="wrap flex flex-col gap-14">
        <SectionHeading id="why-title" eyebrow={whyChoose.eyebrow} title={whyChoose.title} tone="dark" />
        <ol className="grid gap-px overflow-hidden rounded-[1.625rem] bg-green/60 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.items.map((item, index) => (
            <Reveal as="li" key={item.title} delay={(index % 3) * 120} className="group flex flex-col gap-4 bg-forest p-8 transition-colors duration-500 hover:bg-green">
              <span aria-hidden="true" className="font-serif text-5xl text-mint transition-transform duration-500 group-hover:-translate-y-1">
                0{index + 1}
              </span>
              <h3 className="font-serif text-3xl leading-tight">{item.title}</h3>
              <p className="leading-relaxed text-mist">{item.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
