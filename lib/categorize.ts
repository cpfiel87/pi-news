import { CATEGORIES, type CategoryId } from "./categories";

// Word-boundary matching prevents short keywords like "ai" matching
// substrings in unrelated words (e.g. "said", "brain", "available").
const keywordRegexCache = new Map<string, RegExp>();
function matchesKeyword(text: string, keyword: string): boolean {
  let re = keywordRegexCache.get(keyword);
  if (!re) {
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    re = new RegExp(`\\b${escaped}\\b`);
    keywordRegexCache.set(keyword, re);
  }
  return re.test(text);
}

export function categorizeArticle(
  title: string,
  description: string,
  sourceCategoryHints: CategoryId[]
): CategoryId {
  const text = `${title} ${description}`.toLowerCase();

  const scores: Record<CategoryId, number> = {} as Record<CategoryId, number>;

  for (const category of CATEGORIES) {
    let score = 0;
    for (const keyword of category.keywords) {
      if (matchesKeyword(text, keyword.toLowerCase())) {
        score += 1;
      }
    }
    // Primary category (first hint) gets a strong boost; secondary hints get a small one.
    const hintIndex = sourceCategoryHints.indexOf(category.id);
    if (hintIndex === 0) score += 1.0;
    else if (hintIndex > 0) score += 0.2;
    scores[category.id] = score;
  }

  const best = Object.entries(scores).sort(([, a], [, b]) => b - a)[0];

  if (best[1] === 0) {
    return sourceCategoryHints[0] ?? "business";
  }

  return best[0] as CategoryId;
}
