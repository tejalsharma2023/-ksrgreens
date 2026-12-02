"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { enquireHref, site } from "@/content/site";
import { NavLinks } from "./NavLinks";

interface MobileMenuProps {
  items: readonly { label: string; href: string }[];
}

export function MobileMenu({ items }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState<string | null>(null);
  const pathname = usePathname();
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the menu after navigating to another page.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="relative z-50 flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-cream"
      >
        <span aria-hidden="true" className="relative block h-4 w-6">
          <span
            className={`absolute left-0 block h-0.5 w-6 bg-current transition-transform duration-300 ${open ? "top-[7px] rotate-45" : "top-0"}`}
          />
          <span
            className={`absolute left-0 top-[7px] block h-0.5 w-6 bg-current transition-opacity duration-300 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`absolute left-0 block h-0.5 w-6 bg-current transition-transform duration-300 ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`}
          />
        </span>
      </button>

      <div
        id={panelId}
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[4.75rem] z-40 overflow-y-auto bg-cream px-5 pb-10 pt-4"
      >
        <nav aria-label="Mobile" className="flex flex-col">
          <NavLinks items={items} variant="sheet" onNavigate={close} />
        </nav>
        <div className="mt-8 flex flex-col gap-3">
          <Link href={enquireHref} onClick={close} className="btn btn-fill w-full">
            Enquire Now
          </Link>
          <a href={site.phoneHref} className="btn btn-line w-full">
            Call {site.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
