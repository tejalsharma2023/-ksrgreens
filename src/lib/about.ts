import "server-only";

import { aboutFallback, aboutWordPressSlug } from "@/content/about";
import { extractTextBlocks } from "./content-mappers";
import { getPageBySlug } from "./wordpress";

export interface CompanyStory {
  heading: string;
  paragraphs: string[];
  closing: string;
  source: "wordpress" | "fallback";
}

/**
 * The "About the Company" story from WordPress, as plain paragraphs.
 * Falls back to the published copy in src/content/about.ts.
 */
export async function getCompanyStory(): Promise<CompanyStory> {
  const page = await getPageBySlug(aboutWordPressSlug);
  if (!page) return { ...aboutFallback, source: "fallback" };

  const blocks = extractTextBlocks(page.content.rendered);
  const headingIndex = blocks.findIndex((block) => /^about the company$/i.test(block));
  const closing = blocks.find((block) => /^At KSR, we listen/i.test(block));
  const paragraphs = blocks
    .slice(headingIndex + 1)
    .filter((block) => block !== closing && block.length > 80)
    // The published page has a stray word "green" after the last sentence.
    .map((block) => block.replace(/(evergreen life\.)\s+green$/i, "$1"));

  if (paragraphs.length === 0) return { ...aboutFallback, source: "fallback" };

  return {
    heading: headingIndex >= 0 ? (blocks[headingIndex] ?? aboutFallback.heading) : aboutFallback.heading,
    paragraphs,
    closing: closing ?? aboutFallback.closing,
    source: "wordpress",
  };
}
