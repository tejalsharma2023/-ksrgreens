import { enquiry } from "@/content/home";
import { site } from "@/content/site";
import { EnquiryForm } from "./EnquiryForm";

export function ContactSection() {
  return (
    <section id="enquire" aria-labelledby="enquire-title" className="wrap grid items-center gap-14 py-24 lg:grid-cols-2 lg:gap-16 lg:py-32">
      <div className="flex flex-col gap-6">
        <p className="eyebrow">{enquiry.eyebrow}</p>
        <h2 id="enquire-title" className="font-serif text-[2.75rem] leading-[0.98] text-forest md:text-7xl lg:text-[5.25rem]">
          {enquiry.title[0]} <em className="text-green">{enquiry.title[1]}</em>
        </h2>
        {enquiry.paragraphs.map((paragraph) => (
          <p key={paragraph} className="max-w-lg text-lg leading-relaxed text-muted">
            {paragraph}
          </p>
        ))}
        <div className="flex flex-wrap gap-3">
          <a href={site.phoneHref} className="btn btn-line">
            Call {site.phoneDisplay}
          </a>
          <a href={site.emailHref} className="btn btn-line">
            Email {site.email}
          </a>
        </div>
        <address className="not-italic text-subtle">{site.addressText}</address>
      </div>
      <EnquiryForm />
    </section>
  );
}
