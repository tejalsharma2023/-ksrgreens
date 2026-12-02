import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { isWpMedia, isWpPage, type WpMedia, type WpPage } from "./wordpress-types";

/**
 * Read-only access to the public WordPress REST API on ksrgreens.in.
 * No credentials are used: everything requested here is public content.
 * Every function returns null (or an empty list) on failure, so pages can
 * fall back gracefully instead of breaking when WordPress is unreachable.
 */

const API_URL = (process.env.WORDPRESS_API_URL ?? "https://ksrgreens.in/wp-json/wp/v2").replace(/\/$/, "");
const TIMEOUT_MS = 15_000;
const MEDIA_PAGE_SIZE = 100;
const MAX_MEDIA_PAGES = 10;

interface JsonResult {
  data: unknown;
  totalPages: number;
}

async function getJson(path: string): Promise<JsonResult | null> {
  const url = `${API_URL}${path}`;
  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) {
      console.error(`[wordpress] ${response.status} ${response.statusText} for ${url}`);
      return null;
    }
    const totalPages = Number(response.headers.get("x-wp-totalpages") ?? "1") || 1;
    return { data: (await response.json()) as unknown, totalPages };
  } catch (error) {
    console.error(`[wordpress] request failed for ${url}:`, error);
    return null;
  }
}

/** A published page by its WordPress slug, or null. */
export async function getPageBySlug(slug: string): Promise<WpPage | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("wordpress", `wp-page-${slug}`);

  const params = new URLSearchParams({ slug, _fields: "id,slug,title,content,modified" });
  const result = await getJson(`/pages?${params.toString()}`);
  if (!result || !Array.isArray(result.data)) return null;
  const page = result.data.find(isWpPage);
  return page ?? null;
}

/** Every image in the media library, following pagination. */
export async function getAllImages(): Promise<WpMedia[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("wordpress", "wp-media");

  const fields = "id,slug,title,alt_text,mime_type,source_url,media_details";
  const images: WpMedia[] = [];
  let totalPages = 1;

  for (let page = 1; page <= Math.min(totalPages, MAX_MEDIA_PAGES); page++) {
    const params = new URLSearchParams({
      per_page: String(MEDIA_PAGE_SIZE),
      page: String(page),
      media_type: "image",
      _fields: fields,
    });
    const result = await getJson(`/media?${params.toString()}`);
    if (!result || !Array.isArray(result.data)) break;
    totalPages = result.totalPages;
    images.push(...result.data.filter(isWpMedia));
  }

  return images;
}
