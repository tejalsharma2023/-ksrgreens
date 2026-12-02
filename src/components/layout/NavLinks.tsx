"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  label: string;
  href: string;
}

interface NavLinksProps {
  items: readonly NavItem[];
  variant?: "bar" | "sheet";
  onNavigate?: () => void;
}

export function NavLinks({ items, variant = "bar", onNavigate }: NavLinksProps) {
  const pathname = usePathname();

  return items.map((item) => {
    const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
    const base =
      variant === "bar"
        ? "rounded-[10px] px-4 py-3 text-base font-medium transition-colors hover:bg-sage hover:text-forest"
        : "block border-b border-sage-deep py-5 font-serif text-4xl text-forest";
    const state = active ? (variant === "bar" ? "bg-sage text-forest" : "text-green") : "text-ink";
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={`${base} ${state}`}
        onClick={onNavigate}
      >
        {item.label}
      </Link>
    );
  });
}
