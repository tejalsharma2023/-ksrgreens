import { marqueeItems } from "@/content/home";

export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div aria-hidden="true" className="-mx-4 rotate-[-1.4deg] overflow-hidden bg-green py-5">
      <div className="flex w-max animate-marquee gap-14">
        {items.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-14 whitespace-nowrap font-serif text-3xl text-cream md:text-4xl">
            {item}
            <span className="h-3.5 w-3.5 rounded-[0_100%_0_100%] bg-mint" />
          </span>
        ))}
      </div>
    </div>
  );
}
