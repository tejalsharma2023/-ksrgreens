/**
 * Gallery settings. Which images appear, and in which category, is read from
 * the WordPress pages "indoor" and "outdoor" (see src/lib/gallery.ts), so the
 * gallery follows any change made there. The WordPress media items have no alt
 * text, so descriptions for the current renders are kept here by file name;
 * new images fall back to a generic description until they get alt text.
 */

export type GalleryCategoryId = "indoor" | "outdoor";

export const galleryCategories: { id: GalleryCategoryId; label: string; wordpressSlug: string }[] = [
  { id: "indoor", label: "Indoor", wordpressSlug: "indoor" },
  { id: "outdoor", label: "Outdoor", wordpressSlug: "outdoor" },
];

export const galleryPage = {
  hero: {
    eyebrow: "Gallery",
    title: "Explore KSR Greens",
    text: "Discover the spaces, architecture and greenery that define KSR Greens.",
    image: {
      src: "https://ksrgreens.in/wp-content/uploads/2023/04/outdoor-3.jpg",
      width: 2000,
      height: 1200,
      alt: "Landscaped courtyard with a pergola between the KSR Greens towers and the clubhouse",
    },
  },
  note: "Images are artist’s impressions and are for illustration only.",
};

export const imageDescriptions: Record<string, string> = {
  "indoor-1.jpg": "Clubhouse café with a bar counter and a backlit library wall",
  "indoor-2.jpg": "Clubhouse café counter with bar stools beside an indoor garden window",
  "indoor-3.jpg": "Clubhouse lounge with a sculptural chandelier and an open staircase",
  "indoor-4.jpg": "Reading lounge with bookshelves and a view of the lawn",
  "indoor-5.jpg": "Indoor gym with strength and cardio equipment",
  "indoor-6.jpg": "Indoor gym with exercise bikes and weight machines",
  "indoor-7.jpg": "Multipurpose hall with a timber wave ceiling and city views",
  "indoor-8.jpg": "Multipurpose hall with a hexagonal floor and wall pattern",
  "indoor-9.jpg": "Mini theatre with tiered recliner seating",
  "indoor-10.jpg": "Mini theatre screen and recliner seating",
  "indoor-11.jpg": "Multipurpose hall at dusk with floor-to-ceiling windows",
  "indoor-12.jpg": "Rooftop infinity swimming pool with a timber deck",
  "outdoor-1.jpg": "Curved lawn and walkway beside a forest column wrapped in greenery",
  "outdoor-2.jpg": "Tree-lined lawn and walkway with a sculpture",
  "outdoor-3.jpg": "Landscaped courtyard with a pergola, the towers and the clubhouse",
  "outdoor-4.jpg": "Tower base with palms, green walls and the internal road",
  "outdoor-5.jpg": "Entrance lobby of Block B with vertical gardens",
  "outdoor-6.jpg": "Internal road lined with green walls and flowering plants",
  "outdoor-7.jpg": "Children’s play area in the landscaped gardens",
  "outdoor-8.jpg": "Water body with bronze sculptures beside the pergola",
  "outdoor-9.jpg": "Entrance with a stone feature wall and sculptures",
  "outdoor-10.jpg": "Tower entrance framed by vertical gardens",
  "outdoor-11.jpg": "Multipurpose sports court at the foot of a tower",
  "outdoor-12.jpg": "View from a balcony over the landscaped gardens",
};
