import Image from "next/image";
import Link from "next/link";
import { brandImages, enquireHref, navigation } from "@/content/site";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-transparent bg-cream/85 backdrop-blur-md supports-[backdrop-filter]:bg-cream/75">
      <div className="wrap flex items-center justify-between gap-6 py-3">
        <Link href="/" aria-label="KSR Greens home" className="flex shrink-0 items-center">
          <Image
            src={brandImages.logo.src}
            width={brandImages.logo.width}
            height={brandImages.logo.height}
            alt={brandImages.logo.alt}
            priority
            quality={80}
            sizes="140px"
            className="h-14 w-auto mix-blend-multiply md:h-16"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          <NavLinks items={navigation} />
          <Link href={enquireHref} className="btn btn-fill ml-3 !min-h-12 !px-6">
            Enquire Now
          </Link>
        </nav>

        <MobileMenu items={navigation} />
      </div>
    </header>
  );
}
