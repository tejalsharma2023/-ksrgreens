import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  id?: string;
}

export function SectionHeading({ eyebrow, title, intro, align = "left", tone = "light", id }: SectionHeadingProps) {
  const centered = align === "center";
  const dark = tone === "dark";
  return (
    <div className={`flex flex-col gap-5 ${centered ? "items-center text-center" : ""}`}>
      <p className={`eyebrow ${dark ? "!text-mint" : ""}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`font-serif text-[2.5rem] leading-[1.02] md:text-6xl lg:text-[4.5rem] ${dark ? "text-cream" : "text-forest"}`}
      >
        {title}
      </h2>
      {intro ? (
        <p className={`max-w-2xl text-lg leading-relaxed ${dark ? "text-mist" : "text-muted"}`}>{intro}</p>
      ) : null}
    </div>
  );
}
