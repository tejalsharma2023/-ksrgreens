/**
 * Home page copy. Source: "KSR Greens — Complete Website Content" PDF
 * (sections 02–11). Images are renders from the WordPress media library.
 */

const uploads = "https://ksrgreens.in/wp-content/uploads/2023/04";

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

const img = (file: string, width: number, height: number, alt: string): ProjectImage => ({
  src: `${uploads}/${file}`,
  width,
  height,
  alt,
});

export const homeImages = {
  clubhouse: img("ClubHouse-main.jpg", 2000, 1387, "KSR Greens residential tower beside the vertical clubhouse, seen from the central lawn"),
  towers: img("NorthEast-View-1-new.jpg", 1500, 817, "The KSR Greens residential towers seen from the approach road"),
  forestColumns: img("outdoor-1.jpg", 2000, 1200, "Curved lawn and walkway beside a forest column wrapped in greenery"),
  courtyard: img("outdoor-3.jpg", 2000, 1200, "Landscaped courtyard with a pergola between the towers and the clubhouse"),
  entrance: img("outdoor-5.jpg", 2000, 1200, "Landscaped entrance lobby of Block B"),
  playArea: img("outdoor-7.jpg", 2000, 1200, "Children’s play area in the landscaped gardens"),
  sculpture: img("outdoor-8.jpg", 2000, 1200, "Water body with sculptures beside the pergola"),
  sportsCourt: img("outdoor-11.jpg", 2000, 1200, "Multipurpose sports court at the foot of a tower"),
  balcony: img("outdoor-12.jpg", 2000, 1200, "View from a balcony over the green landscaped gardens"),
  cafe: img("indoor-1.jpg", 2000, 1200, "Clubhouse café and library lounge"),
  lounge: img("indoor-3.jpg", 2000, 1200, "Clubhouse lounge with a sculptural chandelier"),
  gym: img("indoor-5.jpg", 2000, 1200, "Indoor gym in the clubhouse"),
  theatre: img("indoor-9.jpg", 2000, 1200, "Mini theatre in the clubhouse"),
  pool: img("indoor-12.jpg", 2000, 1200, "Rooftop infinity swimming pool"),
} as const;

export const hero = {
  eyebrow: "KSR Homes presents",
  projectName: "KSR Greens",
  headline: ["A Higher Standard of Living.", "A Better Way of Life."],
  body: "Discover a new dimension of residential living at KSR Greens. Featuring two iconic residential towers, 30 floors of contemporary architecture and an exclusive 8-floor vertical clubhouse, experience a lifestyle where luxury, recreation and everyday convenience come together.",
  highlightsTitle: "Project Highlights",
  highlights: [
    "2 Iconic Residential Towers",
    "30 Floors of Elevated Living",
    "8-Floor Vertical Clubhouse",
    "Rooftop Infinity Swimming Pool",
  ],
  primaryCta: { label: "Book a Site Visit", href: "#enquire" },
  secondaryCta: { label: "Explore KSR Greens", href: "#about-ksr-greens" },
  slides: [homeImages.clubhouse, homeImages.forestColumns, homeImages.pool],
} as const;

export const advantage = {
  eyebrow: "The KSR Greens Advantage",
  title: "Experience More. Live Better.",
  stats: [
    { value: 2, label: "Residential Towers", text: "Two iconic towers designed for elevated living." },
    { value: 30, label: "Floors", text: "Contemporary high-rise residential living." },
    { value: 8, label: "Clubhouse Floors", text: "An exclusive vertical lifestyle destination." },
  ],
  amenitiesCard: { label: "Lifestyle Amenities", text: "Spaces for fitness, leisure and recreation." },
} as const;

export const aboutProject = {
  eyebrow: "About KSR Greens",
  title: ["More Than a Home.", "A Complete Living Experience."],
  paragraphs: [
    "KSR Greens by KSR Homes brings together contemporary architecture, thoughtfully designed residences and an exceptional collection of lifestyle amenities.",
    "Featuring two residential towers with 30 floors, KSR Greens is envisioned as a premium residential community where comfort, convenience and recreation become part of everyday life.",
    "From the exclusive eight-floor vertical clubhouse to the rooftop infinity swimming pool, landscaped gardens and dedicated recreational spaces, every element is designed to create a more fulfilling living experience.",
    "Whether you want to stay active, spend quality time with family, unwind after a busy day or connect with your community, KSR Greens offers spaces that complement the way you want to live.",
  ],
  cta: { label: "Discover KSR Greens", href: "/about" },
  images: [homeImages.towers, homeImages.entrance, homeImages.balcony],
} as const;

export interface AmenityGroup {
  number: string;
  title: string;
  tagline: string;
  text: string;
  items: string[];
  image: ProjectImage;
}

export const amenities: { eyebrow: string; title: string; intro: string; groups: AmenityGroup[] } = {
  eyebrow: "A World of Experiences",
  title: "Premium Amenities for a Better Life.",
  intro:
    "At KSR Greens, lifestyle goes beyond the comfort of your home. Discover thoughtfully designed spaces for fitness, entertainment, relaxation, celebrations and community living.",
  groups: [
    {
      number: "01",
      title: "Vertical Clubhouse & Indoor Experiences",
      tagline: "Your Lifestyle. Elevated Across Eight Floors.",
      text: "Experience an exclusive clubhouse designed to bring recreation, fitness and entertainment closer to home.",
      items: [
        "8-Floor Vertical Clubhouse",
        "Indoor Gym / Fitness Centre",
        "Multipurpose Hall",
        "Mini Theatre",
        "Library",
        "Lounge Area",
        "Café / Indoor Dining Space",
        "Table Tennis",
        "Billiards Table",
        "Climbing Wall",
      ],
      image: homeImages.lounge,
    },
    {
      number: "02",
      title: "Fitness & Sports",
      tagline: "Stay Active. Stay Inspired.",
      text: "Spaces designed to encourage an active lifestyle, whether you enjoy individual fitness or friendly competition.",
      items: [
        "Infinity Rooftop Swimming Pool",
        "Jogging Track",
        "Pedestrian Walkways",
        "Multipurpose Sports Court",
        "Cricket Pitch",
        "Fitness Station",
        "Yoga & Meditation Area",
      ],
      image: homeImages.sportsCourt,
    },
    {
      number: "03",
      title: "Social & Celebration Spaces",
      tagline: "Make Every Gathering Memorable.",
      text: "Enjoy dedicated spaces for celebrations, community gatherings and special moments with family and friends.",
      items: [
        "Amphitheatre",
        "Party Lawn",
        "Mini Party Area",
        "Barbecue Counter",
        "Stage Under Pergola",
        "Seating Deck Under Pergola",
        "Entrance Deck Under Pergola",
      ],
      image: homeImages.sculpture,
    },
    {
      number: "04",
      title: "Nature & Family Spaces",
      tagline: "A Little More Green. A Lot More Living.",
      text: "Reconnect with nature through thoughtfully planned outdoor spaces designed for relaxation and family experiences.",
      items: [
        "Landscaped Gardens & Lawns",
        "Water Bodies with Sculptures",
        "Forest Columns (6 Metres High)",
        "Children's Play Area",
        "Elderly Seating Area",
      ],
      image: homeImages.playArea,
    },
  ],
};

export const location = {
  eyebrow: "Location Advantage",
  title: "Everything You Need, Within Reach.",
  paragraphs: [
    "A well-connected address makes everyday life more convenient. KSR Greens brings residential comfort together with access to essential destinations, educational institutions, healthcare facilities, shopping and entertainment.",
    "Enjoy the convenience of staying connected to the places that matter while experiencing the comfort of a thoughtfully planned residential community.",
  ],
  highlightsTitle: "Location Highlights",
  highlights: [
    "Convenient Road Connectivity",
    "Nearby Metro Connectivity",
    "Educational Institutions",
    "Healthcare Facilities",
    "Shopping & Entertainment Destinations",
    "Access to Key Commercial Hubs",
  ],
  travelTimes: [
    { place: "Miyapur Metro Station", minutes: 5 },
    { place: "Supermarkets & Daily Essentials", minutes: 8 },
    { place: "Nearby Hospitals", minutes: 10 },
    { place: "International Schools", minutes: 12 },
    { place: "Shopping Malls & Entertainment", minutes: 12 },
    { place: "HITEC City", minutes: 15 },
    { place: "ORR Access", minutes: 20 },
  ],
  travelNote: "Travel times are approximate and subject to traffic conditions.",
  cta: "Get Directions",
} as const;

export const whyChoose = {
  eyebrow: "The KSR Greens Difference",
  title: "Designed Around the Way You Want to Live.",
  items: [
    { title: "Two Iconic Residential Towers", text: "Experience contemporary high-rise living across two residential towers featuring 30 floors." },
    {
      title: "An Exclusive 8-Floor Vertical Clubhouse",
      text: "Discover an elevated lifestyle destination with dedicated spaces for fitness, recreation, entertainment and social experiences.",
    },
    { title: "Extensive Lifestyle Amenities", text: "Enjoy a wide selection of indoor and outdoor amenities designed to make everyday life more enjoyable." },
    {
      title: "Spaces for Every Generation",
      text: "From children's play areas to elderly seating spaces, KSR Greens brings together experiences for different generations.",
    },
    { title: "Fitness, Wellness & Recreation", text: "Stay active with dedicated sports facilities, fitness spaces, jogging tracks and yoga areas." },
    {
      title: "Nature-Inspired Outdoor Spaces",
      text: "Relax and reconnect with beautifully planned gardens, lawns, water features and outdoor seating spaces.",
    },
  ],
} as const;

export const galleryTeaser = {
  eyebrow: "Explore KSR Greens",
  title: "A Glimpse Into Elevated Living.",
  intro:
    "Discover the architectural vision, lifestyle spaces and thoughtfully designed amenities that make KSR Greens a distinctive residential destination.",
  cta: { label: "View Project Gallery", href: "/gallery" },
  images: [homeImages.courtyard, homeImages.cafe, homeImages.gym, homeImages.pool, homeImages.playArea, homeImages.theatre],
} as const;

export const faqs = {
  eyebrow: "Need More Information?",
  title: "Frequently Asked Questions",
  intro: "Find answers to common questions about KSR Greens, its features, amenities and residential experience.",
  items: [
    {
      q: "What is KSR Greens?",
      a: "KSR Greens is a residential development by KSR Homes, featuring two residential towers with 30 floors and an extensive collection of lifestyle amenities.",
    },
    {
      q: "How many towers are there in KSR Greens?",
      a: "KSR Greens features two residential towers designed to offer a contemporary high-rise living experience.",
    },
    { q: "How many floors does the project have?", a: "The project features 30 floors across its two residential towers." },
    {
      q: "What is special about the clubhouse at KSR Greens?",
      a: "KSR Greens features an exclusive 8-floor vertical clubhouse with dedicated spaces for fitness, recreation, entertainment and social activities.",
    },
    {
      q: "What amenities are available at KSR Greens?",
      a: "The project offers a wide range of amenities, including an infinity rooftop swimming pool, indoor gym, mini theatre, library, multipurpose hall, sports facilities, landscaped gardens, children's play area and dedicated social spaces.",
    },
    {
      q: "Does KSR Greens have a swimming pool?",
      a: "Yes. KSR Greens features an infinity rooftop swimming pool as part of its lifestyle amenities.",
    },
    {
      q: "Are there dedicated fitness and sports facilities?",
      a: "Yes. Amenities include an indoor gym, jogging track, multipurpose sports court, cricket pitch, fitness station, table tennis, billiards and yoga and meditation areas.",
    },
    {
      q: "Are there facilities for children and senior citizens?",
      a: "Yes. The project includes a dedicated children's play area and an elderly seating area, along with landscaped outdoor spaces.",
    },
    {
      q: "Does KSR Greens offer spaces for social gatherings and celebrations?",
      a: "Yes. Residents can enjoy an amphitheatre, party lawn, mini party area, barbecue counter and multiple pergola spaces designed for gatherings and celebrations.",
    },
    {
      q: "What apartment configurations are available?",
      a: "For information about available apartment configurations, please contact our sales team.",
    },
    {
      q: "What is the starting price of apartments at KSR Greens?",
      a: "For the latest pricing, apartment availability and detailed project information, please submit an enquiry or contact our sales team.",
    },
    {
      q: "How can I schedule a site visit?",
      a: "You can schedule a site visit by submitting your details through the enquiry form. Our team will contact you to coordinate your visit.",
    },
    {
      q: "How can I get more information about KSR Greens?",
      a: "Fill in the enquiry form with your name and contact details. Our team will get in touch with you and assist with your questions.",
    },
  ],
} as const;

export const enquiry = {
  eyebrow: "Your Next Chapter Starts Here",
  title: ["Your Dream Home.", "Your Elevated Lifestyle."],
  paragraphs: [
    "Discover a lifestyle where contemporary architecture, exceptional amenities and everyday comfort come together.",
    "Make KSR Greens the place where your next chapter begins.",
  ],
  formTitle: "Enquire Now",
  formIntro: "Take the first step towards your dream home.",
  submitLabel: "Get Project Details",
  privacyNote: "Your information is safe with us.",
  configurations: ["3 BHK"],
  contactTimes: ["Morning (9am – 12pm)", "Afternoon (12pm – 4pm)", "Evening (4pm – 8pm)"],
} as const;

export const marqueeItems = [
  "Rooftop Infinity Pool",
  "Forest Columns",
  "8-Floor Vertical Clubhouse",
  "Landscaped Gardens",
  "Jogging Track",
  "Amphitheatre",
  "Mini Theatre",
  "Party Lawn",
] as const;
