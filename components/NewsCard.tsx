import type { NewsArticle } from "@/lib/fetchNews";

function timeAgo(dateStr: string): string {
  const ms = new Date(dateStr).getTime();
  if (isNaN(ms)) return "";
  const diff = Date.now() - ms;
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function NewsCard({ article }: { article: NewsArticle }) {
  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex gap-4 p-4 rounded-xl border border-zinc-200 hover:border-zinc-400 hover:bg-zinc-50 transition-colors group overflow-hidden w-full"
    >
      {article.imageUrl && (
        <img
          src={article.imageUrl}
          alt=""
          loading="lazy"
          className="w-20 h-20 object-cover rounded-lg flex-shrink-0 bg-zinc-100"
          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
        />
      )}
      <div className="flex flex-col gap-1 min-w-0">
        <p className="text-xs font-medium text-blue-600 uppercase tracking-wide">
          {article.source}
        </p>
        <h3 className="text-sm font-semibold text-zinc-900 leading-snug line-clamp-2 group-hover:text-blue-700 transition-colors break-words">
          {article.title}
        </h3>
        {article.description && (
          <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed break-words">
            {article.description}
          </p>
        )}
        <p className="text-xs text-zinc-400 mt-auto pt-1">{timeAgo(article.publishedAt)}</p>
      </div>
    </a>
  );
}
