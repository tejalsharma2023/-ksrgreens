/**
 * About Us copy. The company story is read live from the WordPress page
 * "ready-to-move-about-us-2" (see src/lib/about.ts); the text below is the
 * same published copy, used only when WordPress cannot be reached.
 */

const uploads = "https://ksrgreens.in/wp-content/uploads/2023/04";

export const aboutWordPressSlug = "ready-to-move-about-us-2";

export const aboutFallback = {
  heading: "About the Company",
  paragraphs: [
    "We started with WHY? Why shouldn’t the homes that we live in be as soothing, efficient, spacious and inspiring like the homes that we see the world over in advanced countries. How could we bring that sophistication, that openness and that great value to our homes? How we could change the way people live? The lifestyle we experienced inspired us to think of building homes sensitive to an individual's needs. It allowed us to welcome change and open avenues to bring homes for people with a progressive lifestyle. To build homes that offer a unique lifestyle and experience every day!",
    "Our expertise and experience in construction with over four decades facilitate building better homes for the generations ahead. Our new project KSR Greens is an endeavour driven by the factor of modern intervention in the lifestyle of people with an integrated living. This project is a transition from how people have been thinking about living their life. This project reinforces the value system of KSR Group that entails quality and timeliness, technical competencies, quality human resources, and sound business ethics integrated into splurging greens which bring a sense of joy and eternal happiness. Home is where it all starts… a flourishing evergreen life.",
  ],
  closing: "At KSR, we listen, understand and try to address your concern. So what’s your concern?",
};

export const aboutPage = {
  hero: {
    eyebrow: "About Us",
    title: "About KSR Homes",
    tagline: "Building homes sensitive to your needs!",
    intro:
      "Over four decades of construction experience, and a simple question that started it all: why shouldn’t the homes we live in be as soothing, efficient, spacious and inspiring as the best homes in the world?",
  },
  philosophy: {
    eyebrow: "Our Philosophy",
    title: "We started with WHY?",
    points: [
      { title: "Sensitive to your needs", text: "Homes designed around the people who live in them, sensitive to an individual’s needs." },
      { title: "Thoughtful, inspiring design", text: "Homes as soothing, efficient, spacious and inspiring as the homes we see the world over." },
      { title: "A progressive lifestyle", text: "Welcoming change, and homes that offer a unique lifestyle and experience every day." },
      { title: "Integrated green living", text: "Splurging greens that bring a sense of joy and eternal happiness: a flourishing evergreen life." },
    ],
  },
  commitment: {
    eyebrow: "Our Commitment",
    title: "The value system of KSR Group.",
    intro: "KSR Greens reinforces the values KSR Group has built on for over four decades.",
    values: ["Quality and timeliness", "Technical competencies", "Quality human resources", "Sound business ethics"],
  },
  project: {
    eyebrow: "Our Project",
    title: "KSR Greens, Miyapur.",
    text: "KSR Greens by KSR Homes brings together contemporary architecture, thoughtfully designed residences and an exceptional collection of lifestyle amenities: two residential towers, 30 floors and an exclusive 8-floor vertical clubhouse.",
  },
  cta: {
    title: "So what’s your concern?",
    text: "At KSR, we listen, understand and try to address your concern.",
  },
  images: {
    hero: { src: `${uploads}/NorthEast-View-1-new.jpg`, width: 1500, height: 817, alt: "The KSR Greens residential towers seen from the approach road" },
    story: { src: `${uploads}/ClubHouse-main.jpg`, width: 2000, height: 1387, alt: "KSR Greens tower beside the vertical clubhouse" },
    detail: { src: `${uploads}/outdoor-10.jpg`, width: 2000, height: 1200, alt: "Tower entrance framed by vertical gardens" },
    lifestyle: { src: `${uploads}/indoor-3.jpg`, width: 2000, height: 1200, alt: "Clubhouse lounge with a sculptural chandelier" },
    gardens: { src: `${uploads}/outdoor-2.jpg`, width: 2000, height: 1200, alt: "Tree-lined lawn and walkway with a sculpture" },
  },
} as const;
