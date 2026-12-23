import fs from "node:fs";
import path from "node:path";
import { getSupabasePublicServerClient } from "@/lib/supabase/server";

function hasLocalFileIfRelative(fileUrl) {
  if (!fileUrl || typeof fileUrl !== "string") return false;
  if (!fileUrl.startsWith("/")) return true;
  const cleanRel = fileUrl.split("?")[0].replace(/^\/+/, "");
  const fullPath = path.join(process.cwd(), "public", cleanRel);
  return fs.existsSync(fullPath);
}

/**
 * Fetches published resources from the existing Supabase `resources` table.
 * Falls back safely to an empty list with an error flag if unavailable.
 */
export async function getPublishedResources({
  limit = null,
  onlyAvailableFiles = false,
} = {}) {
  const supabase = getSupabasePublicServerClient();
  if (!supabase) {
    return { resources: [], error: "Supabase configuration missing" };
  }

  let query = supabase
    .from("resources")
    .select("id, created_at, title, description, category, type, format, file_url, thumbnail_url")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (limit && !onlyAvailableFiles) {
    query = query.limit(limit);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Failed to fetch published resources:", error.message);
    return { resources: [], error: "Unable to load resources right now." };
  }

  let rows = data || [];
  if (onlyAvailableFiles) {
    rows = rows.filter((item) => hasLocalFileIfRelative(item.file_url));
  }
  if (limit) {
    rows = rows.slice(0, limit);
  }

  return { resources: rows, error: null };
}
