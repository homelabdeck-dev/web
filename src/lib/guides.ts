import "server-only";

import fs from "node:fs";
import path from "node:path";

export interface GuideSection {
  /** `image`: en[0] = image path under /public, en[1] = alt text, en[2] = optional caption. */
  kind: "list" | "steps" | "text" | "code" | "image";
  headingEn: string;
  headingBg: string;
  en: string[];
  bg: string[];
}

export interface Guide {
  slug: string;
  date: string;
  titleEn: string;
  titleBg: string;
  descriptionEn: string;
  descriptionBg: string;
  /** Optional Open Graph image, path under /public (1200x630). */
  image?: string;
  introEn: string[];
  introBg: string[];
  /** Comparison rows: the SaaS being replaced and the catalog app slug. */
  rows: { insteadOf: string; app: string }[]; // may be empty (no table)
  /** Extra catalog slugs the guide covers, beyond the comparison rows. */
  apps?: string[];
  sections: GuideSection[];
}

/** Catalog slugs a guide covers: comparison rows first, then `apps`. */
export function guideAppSlugs(guide: Guide): string[] {
  return [
    ...new Set([...guide.rows.map((row) => row.app), ...(guide.apps ?? [])]),
  ];
}

/** Guides that cover the given app slug, newest first. */
export function getGuidesForApp(slug: string): Guide[] {
  return getAllGuides().filter((guide) => guideAppSlugs(guide).includes(slug));
}

const DIR = path.join(process.cwd(), "src/content/guides");

/** All guides, newest first. */
export function getAllGuides(): Guide[] {
  return fs
    .readdirSync(DIR)
    .filter((file) => file.endsWith(".json"))
    .map(
      (file) =>
        JSON.parse(fs.readFileSync(path.join(DIR, file), "utf-8")) as Guide,
    )
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function getGuide(slug: string): Guide | undefined {
  return getAllGuides().find((guide) => guide.slug === slug);
}
