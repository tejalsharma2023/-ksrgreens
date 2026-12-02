import type { WpMedia } from "./wordpress-types";

/**
 * Turns WordPress (Elementor) HTML into plain, structured data.
 * Nothing here returns HTML: components render text and images only, so no
 * WordPress markup or script ever reaches the page.
 */

export interface SiteImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#039;": "'",
  "&#39;": "'",
  "&nbsp;": " ",
  "&#8217;": "’",
  "&#8216;": "‘",
  "&#8220;": "“",
  "&#8221;": "”",
  "&#8211;": "–",
  "&#8212;": "—",
  "&#8230;": "…",
  "&hellip;": "…",
};

export function decodeEntities(text: string): string {
  return text
    .replace(/&#(\d+);/g, (match, code: string) => (ENTITIES[match] ?? String.fromCodePoint(Number(code))))
    .replace(/&[a-z]+;/gi, (match) => ENTITIES[match.toLowerCase()] ?? match);
}

/** Strip every tag and collapse whitespace. */
export function toPlainText(html: string): string {
  const withoutCode = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ");
  return decodeEntities(withoutCode.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

/** Text blocks (headings, paragraphs, Elementor text widgets) in document order. */
export function extractTextBlocks(html: string): string[] {
  const blocks: string[] = [];
  const pattern = /<(h[1-6]|p)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  for (const match of html.matchAll(pattern)) {
    const text = toPlainText(match[2] ?? "");
    if (text) blocks.push(text);
  }
  return blocks;
}

/** Unique upload URLs of full-size images, in the order they appear. */
export function extractImageUrls(html: string): string[] {
  const urls = new Set<string>();
  const pattern = /(?:src|href)=["'](https?:\/\/[^"']+\/wp-content\/uploads\/[^"']+\.(?:jpe?g|png|webp))["']/gi;
  for (const match of html.matchAll(pattern)) {
    const url = match[1];
    if (!url) continue;
    // Skip WordPress-generated size variants such as photo-300x180.jpg.
    if (/-\d+x\d+\.(?:jpe?g|png|webp)$/i.test(url)) continue;
    urls.add(url.replace(/^http:/, "https:"));
  }
  return [...urls];
}

function humanise(slug: string): string {
  return slug.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

/** A media item mapped to what the UI needs. */
export function toSiteImage(media: WpMedia, fallbackAlt: string): SiteImage | null {
  const width = media.media_details?.width;
  const height = media.media_details?.height;
  if (!width || !height) return null;
  const alt = media.alt_text.trim() || fallbackAlt || humanise(media.slug);
  return { src: media.source_url.replace(/^http:/, "https:"), width, height, alt };
}

export function indexMediaByUrl(media: WpMedia[]): Map<string, WpMedia> {
  const map = new Map<string, WpMedia>();
  for (const item of media) map.set(item.source_url.replace(/^http:/, "https:"), item);
  return map;
}
