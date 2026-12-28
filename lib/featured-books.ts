import { unstable_cache } from "next/cache";

import { createClient } from "@supabase/supabase-js";

import "server-only";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
);

const BUCKET = "featured-covers";
const BOOKS_PER_WEEK = 3;
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

interface FeaturedBookRow {
  readonly title: string;
  readonly author: string;
  readonly image_path: string;
}

export interface FeaturedBook {
  readonly title: string;
  readonly author: string;
  readonly src: string;
}

function pickWeeklyBooks(rows: FeaturedBookRow[]): FeaturedBookRow[] {
  if (rows.length <= BOOKS_PER_WEEK) return rows;

  const week = Math.floor(Date.now() / WEEK_MS);
  const start = (week * BOOKS_PER_WEEK) % rows.length;

  return Array.from(
    { length: BOOKS_PER_WEEK },
    (_, i) => rows[(start + i) % rows.length],
  );
}

function toFeaturedBook(row: FeaturedBookRow): FeaturedBook {
  return {
    title: row.title,
    author: row.author,
    src: supabase.storage.from(BUCKET).getPublicUrl(row.image_path).data
      .publicUrl,
  };
}

const getActiveRows = unstable_cache(
  async (): Promise<FeaturedBookRow[]> => {
    const { data, error } = await supabase
      .from("featured_books")
      .select("title,author,image_path")
      .eq("is_active", true)
      .order("id");

    if (error) throw error;
    return data;
  },
  ["featured-books"],
  { revalidate: 3600, tags: ["featured-books"] },
);

export async function getFeaturedBooks(): Promise<FeaturedBook[]> {
  try {
    const rows = await getActiveRows();
    return pickWeeklyBooks(rows).map(toFeaturedBook);
  } catch (error) {
    console.error("Error fetching featured books:", error);
    return [];
  }
}
