/**
 * The subset of the WordPress REST API (wp/v2) that this site reads.
 * Fields are requested with `_fields`, so only these are present.
 */

export interface WpRendered {
  rendered: string;
}

export interface WpPage {
  id: number;
  slug: string;
  title: WpRendered;
  content: WpRendered;
  modified: string;
}

export interface WpImageSize {
  file: string;
  width: number;
  height: number;
  mime_type?: string;
  source_url: string;
}

export interface WpMedia {
  id: number;
  slug: string;
  title: WpRendered;
  alt_text: string;
  mime_type: string;
  source_url: string;
  media_details?: {
    width?: number;
    height?: number;
    sizes?: Record<string, WpImageSize>;
  };
}

export function isWpPage(value: unknown): value is WpPage {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === "number" &&
    typeof v.slug === "string" &&
    typeof (v.content as WpRendered | undefined)?.rendered === "string"
  );
}

export function isWpMedia(value: unknown): value is WpMedia {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.id === "number" && typeof v.source_url === "string" && typeof v.mime_type === "string";
}
