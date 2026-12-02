/**
 * Site-wide facts. Source: the KSR Greens content PDF and the published
 * ksrgreens.in website. Only confirmed details belong here.
 */

export const site = {
  name: "KSR Greens",
  company: "KSR Homes",
  tagline: "Building Homes. Creating Better Living Experiences.",
  description:
    "KSR Greens by KSR Homes: two residential towers, 30 floors and an exclusive 8-floor vertical clubhouse in Miyapur, Hyderabad.",
  phoneDisplay: "+91 78338 68686",
  phoneHref: "tel:+917833868686",
  email: "sales@ksrhomes.com",
  emailHref: "mailto:sales@ksrhomes.com",
  address: {
    line: "KSR Greens, Hafeezpet, Madeenaguda",
    city: "Hyderabad",
    region: "Telangana",
    postalCode: "500049",
    country: "IN",
  },
  addressText: "KSR Greens, Hafeezpet, Madeenaguda, Hyderabad, Telangana 500049",
  mapsUrl: "https://goo.gl/maps/5tLc5HAEXVrmGV1j7",
  privacyPolicyUrl: "https://ksrgreens.in/privacy-policy/",
  social: [
    { label: "Facebook", href: "https://www.facebook.com/Ksrhomes-100298098757880/" },
    { label: "Instagram", href: "https://www.instagram.com/ksr_homes/" },
    { label: "YouTube", href: "https://www.youtube.com/c/KSRHomesHyderabad" },
  ],
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Gallery", href: "/gallery" },
] as const;

export const enquireHref = "/#enquire";

/** Confirmed by the KSR Greens team for publication. */
export const keyFacts = {
  towers: 2,
  floors: 30,
  clubhouseFloors: 8,
  configuration: "3 BHK",
  sizeRange: "1600–1900 sq ft",
  status: "Ready to move",
  startingPrice: "₹1.6 Cr",
} as const;

/** Logos and icon from the WordPress media library. */
export const brandImages = {
  logo: {
    src: "https://ksrgreens.in/wp-content/uploads/2023/04/KSR-Greens-logo.png",
    width: 537,
    height: 300,
    alt: "KSR Greens — Life Reimagined @ Miyapur",
  },
  logoWhite: {
    src: "https://ksrgreens.in/wp-content/uploads/2019/06/KSR-Greens-logo-white-1.png",
    width: 537,
    height: 300,
    alt: "KSR Greens",
  },
} as const;

/** The disclaimer published on ksrgreens.in, reproduced word for word. */
export const disclaimer = [
  "Welcome to www.ksrgreens.in",
  "Thank you for visiting us. Please read the following carefully and note that this Disclaimer applies to entire website.",
  "The website is being updated as per TS RERA rules and regulations.",
  "Therefore, by accessing any section of the website, you confirm your understanding that the information including images, details, brochures and marketing collaterals, etc. on this website are for informational purposes only. All information is subject to change from time to time and you are advised to cross-verify the facts with our authorized sales representatives only. Nothing in this website constitutes advertising, marketing, booking, selling or an offer for sale, or invitation to purchase a unit in any project of the company. The Company is not liable for any consequence of any action taken by you relying on such material/ information on this website.",
] as const;

export function siteUrl(): string {
  return (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
}
