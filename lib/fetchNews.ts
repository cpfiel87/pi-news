import { RSS_SOURCES } from "./sources";
import { categorizeArticle } from "./categorize";
import type { CategoryId, IndustryId } from "./categories";

export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  url: string;
  source: string;
  publishedAt: string;
  industry: IndustryId;
  category: CategoryId;
  imageUrl?: string;
}

interface RssItem {
  title?: string;
  description?: string;
  link?: string;
  pubDate?: string;
  enclosure?: { url?: string };
  "media:content"?: { url?: string };
  "media:thumbnail"?: { url?: string };
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").replace(/&[a-z]+;/gi, " ").trim();
}

const MONTH_INDEX: Record<string, number> = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
  jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
};

function parseDate(dateStr: string): Date {
  // Handle FierceBiotech-style format: "Mar 25, 2026 4:30am"
  const fierce = dateStr.match(/^(\w{3})\s+(\d{1,2}),\s+(\d{4})\s+(\d{1,2}):(\d{2})(am|pm)$/i);
  if (fierce) {
    const month = MONTH_INDEX[fierce[1].toLowerCase()];
    if (month !== undefined) {
      let hours = parseInt(fierce[4], 10);
      const mins = parseInt(fierce[5], 10);
      const isPm = fierce[6].toLowerCase() === "pm";
      if (isPm && hours !== 12) hours += 12;
      if (!isPm && hours === 12) hours = 0;
      return new Date(parseInt(fierce[3], 10), month, parseInt(fierce[2], 10), hours, mins);
    }
  }

  const d = new Date(dateStr);
  if (!isNaN(d.getTime())) return d;

  return new Date();
}

function parseRssXml(xml: string): RssItem[] {
  const items: RssItem[] = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/gi;
  let match;

  while ((match = itemRegex.exec(xml)) !== null) {
    const itemXml = match[1];

    const get = (tag: string) => {
      const m = new RegExp(`<${tag}[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?<\\/${tag}>`, "i").exec(itemXml);
      return m ? m[1].trim() : undefined;
    };

    const enclosureUrl = /<enclosure[^>]+url="([^"]+)"/.exec(itemXml)?.[1];
    const mediaContentUrl = /<media:content[^>]+url="([^"]+)"/.exec(itemXml)?.[1];

    items.push({
      title: get("title"),
      description: get("description"),
      link: get("link"),
      pubDate: get("pubDate"),
      enclosure: enclosureUrl ? { url: enclosureUrl } : undefined,
      "media:content": mediaContentUrl ? { url: mediaContentUrl } : undefined,
    });
  }

  return items;
}

async function fetchRssFeed(url: string): Promise<RssItem[]> {
  try {
    const res = await fetch(url, {
      cache: "no-store",
      headers: { "User-Agent": "ProcessIndustriesNews/1.0" },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return [];
    const xml = await res.text();
    return parseRssXml(xml);
  } catch {
    return [];
  }
}

export async function fetchAllNews(): Promise<NewsArticle[]> {
  const results = await Promise.allSettled(
    RSS_SOURCES.map((source) =>
      fetchRssFeed(source.url).then((items) =>
        items.map((item): NewsArticle => {
          const title = item.title ? stripHtml(item.title) : "Untitled";
          const description = item.description ? stripHtml(item.description).slice(0, 300) : "";
          const category = categorizeArticle(title, description, source.categories);
          const imageUrl =
            item["media:content"]?.url ??
            item["media:thumbnail"]?.url ??
            item.enclosure?.url;

          return {
            id: `${source.name}-${item.link ?? title}`,
            title,
            description,
            url: item.link ?? "#",
            source: source.name,
            publishedAt: parseDate(item.pubDate ?? "").toISOString(),
            industry: source.industry,
            category,
            imageUrl,
          };
        })
      )
    )
  );

  const seen = new Set<string>();
  const articles: NewsArticle[] = [];
  for (const result of results) {
    if (result.status === "fulfilled") {
      for (const article of result.value) {
        const key = article.url === "#" ? article.id : article.url;
        if (!seen.has(key)) {
          seen.add(key);
          articles.push(article);
        }
      }
    }
  }

  const cutoff = Date.now() - 5 * 24 * 60 * 60 * 1000;

  return articles
    .filter((a) => new Date(a.publishedAt).getTime() >= cutoff)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}
