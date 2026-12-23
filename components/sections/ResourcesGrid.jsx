"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Download, ExternalLink, FileText, Search, Video } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { cn, isSafeUrl } from "@/lib/utils";

export function ResourcesGrid({ initialResources = [], loadError = null }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(initialResources.map((r) => r.category).filter(Boolean))
    );
    return ["All", ...unique];
  }, [initialResources]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return initialResources.filter((item) => {
      const matchesCat = category === "All" || item.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.title?.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q)
      );
    });
  }, [initialResources, search, category]);

  if (loadError) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-8 text-center">
        <p className="text-base font-semibold text-navy">Resources Temporarily Unavailable</p>
        <p className="mt-1 text-sm text-ink-subtle">{loadError}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Search and Category Filters */}
      <div className="flex flex-col gap-4 rounded-2xl border border-surface-border bg-white p-4 shadow-soft sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <label htmlFor="resource-search" className="sr-only">
            Search resources
          </label>
          <input
            id="resource-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search career guides, study tips..."
            className="h-10 w-full rounded-lg border border-surface-border bg-surface-warm pl-10 pr-4 text-sm text-ink placeholder:text-slate-400 focus:border-emerald-brand focus:outline-none focus:ring-2 focus:ring-emerald-brand/20"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-xs font-semibold transition",
                  active
                    ? "bg-navy text-white"
                    : "bg-surface-paper text-ink-subtle hover:bg-slate-200/70 hover:text-navy"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-surface-border bg-white p-12 text-center">
          <p className="text-base font-semibold text-navy">No matching resources found</p>
          <p className="mt-1 text-sm text-ink-muted">
            {initialResources.length === 0
              ? "Published guides and publications will appear here once added."
              : "Try clearing your search or selecting another category."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const isVideo = item.type === "video";
            const validHref = isSafeUrl(item.file_url);
            return (
              <motion.article
                key={item.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col justify-between rounded-2xl border border-surface-border bg-white p-6 shadow-soft transition-shadow hover:shadow-card"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-soft text-emerald-brand">
                      {isVideo ? (
                        <Video className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <FileText className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>
                    <Badge tone={item.category === "Career" ? "gold" : "emerald"}>
                      {item.category || "Resource"}
                    </Badge>
                  </div>

                  <h3 className="text-lg font-bold leading-snug text-navy">{item.title}</h3>
                  {item.description && (
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-surface-border pt-4">
                  <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                    {item.format || (isVideo ? "Video" : "PDF")}
                  </span>
                  {validHref ? (
                    <a
                      href={item.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-soft px-3.5 py-2 text-xs font-semibold text-emerald-dark transition hover:bg-emerald-brand hover:text-white"
                    >
                      {isVideo ? (
                        <>
                          Watch <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          Download <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        </>
                      )}
                    </a>
                  ) : (
                    <span className="text-xs text-ink-muted">File unavailable</span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
}
