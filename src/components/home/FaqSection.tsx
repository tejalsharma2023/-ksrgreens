import { SectionHeading } from "@/components/common/SectionHeading";
import { faqs } from "@/content/home";

export function FaqSection() {
  return (
    <section id="faqs" aria-labelledby="faqs-title" className="bg-sage py-24 lg:py-32">
      <div className="wrap flex max-w-5xl flex-col gap-12">
        <SectionHeading id="faqs-title" eyebrow={faqs.eyebrow} title={faqs.title} intro={faqs.intro} align="center" />
        <div className="flex flex-col gap-3">
          {faqs.items.map((item, index) => (
            <details key={item.q} name="faq" open={index === 0} className="group rounded-[1.125rem] bg-white">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-5 rounded-[1.125rem] px-6 py-5 text-lg font-semibold text-forest transition-colors hover:bg-cream md:px-7 [&::-webkit-details-marker]:hidden">
                <span>
                  <span aria-hidden="true" className="mr-3 font-serif text-green">
                    {String(index + 1).padStart(2, "0")}.
                  </span>
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-forest text-xl text-white transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="animate-rise px-6 pb-6 leading-relaxed text-muted [animation-duration:0.5s] md:px-7">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
