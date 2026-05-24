import categoryConfig from "@/config/categories.json";

export type IndustryId =
  | "chemical"
  | "food"
  | "energy"
  | "agriculture"
  | "mining";

// CategoryId is derived from categories.json.
// If you add/remove a category there, update this type to match.
export type CategoryId =
  | "business"
  | "rnd"
  | "regulatory"
  | "ai"
  | "supply-chain";

export interface Industry {
  id: IndustryId;
  label: string;
}

export interface Category {
  id: CategoryId;
  label: string;
  keywords: string[];
}

export const INDUSTRIES: Industry[] = [
  { id: "chemical", label: "Chemical" },
  { id: "food", label: "Food & Beverage" },
  { id: "energy", label: "Oil, Gas & Energy" },
  { id: "agriculture", label: "Agriculture" },
  { id: "mining", label: "Mining & Metals" },
];

export const CATEGORIES: Category[] = categoryConfig.categories as Category[];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
) as Record<CategoryId, Category>;
