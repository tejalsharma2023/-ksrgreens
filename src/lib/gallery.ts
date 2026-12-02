import "server-only";

import { galleryCategories, imageDescriptions, type GalleryCategoryId } from "@/content/gallery";
import { extractImageUrls, extractTextBlocks, indexMediaByUrl, toSiteImage, type SiteImage } from "./content-mappers";
import { getAllImages, getPageBySlug } from "./wordpress";

export interface GalleryImage extends SiteImage {
  id: number;
  category: GalleryCategoryId;
}

export interface GalleryCategory {
  id: GalleryCategoryId;
  label: string;
  heading: string | null;
  text: string | null;
  count: number;
}

export interface Gallery {
  categories: GalleryCategory[];
  images: GalleryImage[];
}

function sentenceCase(text: string): string {
  // WordPress headings are typed in capitals; show them in sentence case.
  if (text !== text.toUpperCase()) return text;
  const lower = text.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

/**
 * Builds the gallery from the WordPress "indoor" and "outdoor" pages: each
 * image is placed in the category of the page that shows it, in that page's
 * order, and matched to the media library for its size. An image that cannot
 * be matched is left out rather than shown with guessed details.
 */
export async function getGallery(): Promise<Gallery> {
  const [media, ...pages] = await Promise.all([
    getAllImages(),
    ...galleryCategories.map((category) => getPageBySlug(category.wordpressSlug)),
  ]);
  const mediaByUrl = indexMediaByUrl(media);
  const seen = new Set<number>();

  const categories: GalleryCategory[] = [];
  const images: GalleryImage[] = [];

  galleryCategories.forEach((category, index) => {
    const page = pages[index];
    const html = page?.content.rendered ?? "";
    const blocks = extractTextBlocks(html);
    let count = 0;

    extractImageUrls(html).forEach((url, position) => {
      const item = mediaByUrl.get(url);
      if (!item || seen.has(item.id)) return;
      const fileName = url.split("/").pop() ?? "";
      const description = imageDescriptions[fileName] ?? `KSR Greens ${category.label.toLowerCase()} view ${position + 1}`;
      const image = toSiteImage(item, description);
      if (!image) return;
      seen.add(item.id);
      images.push({ ...image, id: item.id, category: category.id });
      count++;
    });

    categories.push({
      id: category.id,
      label: category.label,
      heading: blocks[0] ? sentenceCase(blocks[0]) : null,
      text: blocks[1] ?? null,
      count,
    });
  });

  return { categories, images };
}
