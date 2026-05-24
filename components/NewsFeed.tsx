"use client";

import { useState } from "react";
import type { NewsArticle } from "@/lib/fetchNews";
import NewsCard from "./NewsCard";

const PAGE_SIZE = 24;

interface Props {
  articles: NewsArticle[];
  category: string;
}

export default function NewsFeed({ articles, category }: Props) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const [prevCategory, setPrevCategory] = useState(category);
  if (category !== prevCategory) {
    setPrevCategory(category);
    setVisibleCount(PAGE_SIZE);
  }

  if (articles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-zinc-400">
        <p className="text-lg font-medium">No articles found</p>
        <p className="text-sm mt-1">Try refreshing the page in a few minutes.</p>
      </div>
    );
  }

  const visible = articles.slice(0, visibleCount);
  const hasMore = visibleCount < articles.length;

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-1 lg:grid-cols-2">
        {visible.map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>
      {hasMore && (
        <div className="flex justify-center mt-6">
          <button
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="px-5 py-2 rounded-lg border border-zinc-200 text-sm text-zinc-600 hover:bg-zinc-50 transition-colors"
          >
            Load more ({articles.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
