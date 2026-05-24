"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import IndustryNav from "@/components/IndustryNav";
import TabNav from "@/components/TabNav";
import NewsFeed from "@/components/NewsFeed";
import { CATEGORIES, INDUSTRIES, type CategoryId, type IndustryId } from "@/lib/categories";
import type { NewsArticle } from "@/lib/fetchNews";

export default function Home() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeIndustry, setActiveIndustry] = useState<IndustryId>("chemical");
  const [activeCategory, setActiveCategory] = useState<CategoryId>("business");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const loadNews = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/news", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to fetch");
      const data: NewsArticle[] = await res.json();
      setArticles(data);
      setLastUpdated(new Date());
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNews();
  }, [loadNews]);

  // Article counts per industry (for the industry selector badges)
  const industryCounts = useMemo(() => {
    const map: Partial<Record<IndustryId, number>> = {};
    for (const a of articles) {
      map[a.industry] = (map[a.industry] ?? 0) + 1;
    }
    return map;
  }, [articles]);

  // Articles filtered to the active industry
  const industryArticles = useMemo(
    () => articles.filter((a) => a.industry === activeIndustry),
    [articles, activeIndustry]
  );

  // Category counts within the active industry
  const categoryCounts = useMemo(() => {
    const map: Partial<Record<CategoryId, number>> = {};
    for (const a of industryArticles) {
      map[a.category] = (map[a.category] ?? 0) + 1;
    }
    return map;
  }, [industryArticles]);

  // Final filtered feed
  const filtered = useMemo(
    () => industryArticles.filter((a) => a.category === activeCategory),
    [industryArticles, activeCategory]
  );

  // Reset category to "business" when switching industries
  const handleIndustryChange = useCallback((id: IndustryId) => {
    setActiveIndustry(id);
    setActiveCategory("business");
  }, []);

  const activeIndustryLabel = INDUSTRIES.find((i) => i.id === activeIndustry)?.label ?? "";

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-zinc-200 bg-white sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-xl font-bold text-zinc-900 tracking-tight">
                Process Industries News by{" "}
                <a
                  href="https://www.juancarlosps.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-blue-600 transition-colors"
                >
                  Juan Carlos
                </a>
              </h1>
              {lastUpdated && (
                <p className="text-xs text-zinc-400 mt-0.5">
                  Updated {lastUpdated.toLocaleTimeString()}
                </p>
              )}
            </div>
            <button
              onClick={loadNews}
              disabled={loading}
              className="text-sm px-3 py-1.5 rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-50 disabled:opacity-40 transition-colors"
            >
              {loading ? "Loading…" : "Refresh"}
            </button>
          </div>

          <IndustryNav
            active={activeIndustry}
            onChange={handleIndustryChange}
            counts={industryCounts}
          />

          <TabNav
            active={activeCategory}
            onChange={setActiveCategory}
            counts={categoryCounts}
          />
        </div>
      </header>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-4 py-6">
        {loading ? (
          <div className="grid gap-3 sm:grid-cols-1 lg:grid-cols-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-28 rounded-xl border border-zinc-100 bg-zinc-50 animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20 text-zinc-400">
            <p className="text-lg font-medium text-zinc-600">Could not load news</p>
            <p className="text-sm mt-1">Check your connection and try again.</p>
            <button
              onClick={loadNews}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors"
            >
              Try again
            </button>
          </div>
        ) : (
          <NewsFeed articles={filtered} category={`${activeIndustry}-${activeCategory}`} />
        )}
      </main>
    </div>
  );
}
