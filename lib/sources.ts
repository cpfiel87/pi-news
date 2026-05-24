import type { CategoryId, IndustryId } from "./categories";

export interface RssSource {
  name: string;
  url: string;
  industry: IndustryId;
  categories: CategoryId[];
}

export const RSS_SOURCES: RssSource[] = [
  // --- Chemical (~190 items) ---
  {
    name: "Chemical Engineering",
    url: "https://www.chemengonline.com/feed/",
    industry: "chemical",
    categories: ["rnd", "supply-chain", "ai"],
  },
  {
    name: "Chemeurope",
    url: "https://www.chemeurope.com/en/news/rss/",
    industry: "chemical",
    categories: ["business", "rnd", "regulatory"],
  },
  {
    name: "Process Worldwide",
    url: "https://www.process-worldwide.com/rss/news.xml",
    industry: "chemical",
    categories: ["supply-chain", "rnd", "business"],
  },
  {
    name: "ScienceDaily Chemistry",
    url: "https://www.sciencedaily.com/rss/matter_energy/chemistry.xml",
    industry: "chemical",
    categories: ["rnd", "ai"],
  },
  {
    name: "Phys.org Chemistry",
    url: "https://phys.org/rss-feed/chemistry-news/",
    industry: "chemical",
    categories: ["rnd", "business"],
  },

  // --- Food & Beverage (~85 items) ---
  {
    name: "Food Dive",
    url: "https://www.fooddive.com/feeds/news/",
    industry: "food",
    categories: ["business", "regulatory"],
  },
  {
    name: "Food Safety News",
    url: "https://www.foodsafetynews.com/feed/",
    industry: "food",
    categories: ["regulatory"],
  },
  {
    name: "Grocery Dive",
    url: "https://www.grocerydive.com/feeds/news/",
    industry: "food",
    categories: ["business", "supply-chain"],
  },
  {
    name: "Food Engineering",
    url: "https://www.foodengineeringmag.com/rss/articles",
    industry: "food",
    categories: ["rnd", "ai", "supply-chain"],
  },
  {
    name: "The Food Institute",
    url: "https://foodinstitute.com/feed/",
    industry: "food",
    categories: ["business"],
  },
  {
    name: "Just Food",
    url: "https://www.just-food.com/rss/",
    industry: "food",
    categories: ["business", "supply-chain", "regulatory"],
  },

  // --- Oil, Gas & Energy (~110 items) ---
  {
    name: "Rigzone",
    url: "https://www.rigzone.com/news/rss/rigzone_latest.aspx",
    industry: "energy",
    categories: ["business", "supply-chain"],
  },
  {
    name: "Energy Monitor",
    url: "https://www.energymonitor.ai/feed/",
    industry: "energy",
    categories: ["business", "rnd"],
  },
  {
    name: "OilPrice.com",
    url: "https://oilprice.com/rss/main",
    industry: "energy",
    categories: ["business", "supply-chain"],
  },
  {
    name: "Offshore Technology",
    url: "https://www.offshore-technology.com/feed/",
    industry: "energy",
    categories: ["rnd", "supply-chain", "ai"],
  },
  {
    name: "CleanTechnica",
    url: "https://cleantechnica.com/feed/",
    industry: "energy",
    categories: ["rnd", "business"],
  },
  {
    name: "Power Magazine",
    url: "https://www.powermag.com/feed/",
    industry: "energy",
    categories: ["rnd", "supply-chain", "regulatory"],
  },

  // --- Agriculture & AgriTech (~110 items) ---
  {
    name: "AgFunder News",
    url: "https://agfundernews.com/feed",
    industry: "agriculture",
    categories: ["business", "ai"],
  },
  {
    name: "CropLife",
    url: "https://www.croplife.com/feed/",
    industry: "agriculture",
    categories: ["regulatory", "rnd", "business"],
  },
  {
    name: "Farm Journal",
    url: "https://www.farmjournal.com/feed/",
    industry: "agriculture",
    categories: ["business", "supply-chain"],
  },
  {
    name: "AG Daily",
    url: "https://www.agdaily.com/feed/",
    industry: "agriculture",
    categories: ["business", "rnd"],
  },
  {
    name: "Precision AG",
    url: "https://www.precisionag.com/feed/",
    industry: "agriculture",
    categories: ["ai", "rnd", "supply-chain"],
  },

  // --- Mining & Metals (~78 items) ---
  {
    name: "Mining.com",
    url: "https://www.mining.com/feed/",
    industry: "mining",
    categories: ["business", "rnd"],
  },
  {
    name: "International Mining",
    url: "https://im-mining.com/feed/",
    industry: "mining",
    categories: ["rnd", "ai", "supply-chain"],
  },
  {
    name: "NS Energy Mining",
    url: "https://www.nsenergybusiness.com/mining/feed/",
    industry: "mining",
    categories: ["business", "supply-chain"],
  },
  {
    name: "Mining Technology",
    url: "https://www.mining-technology.com/feed/",
    industry: "mining",
    categories: ["rnd", "regulatory", "supply-chain"],
  },
  {
    name: "MetalMiner",
    url: "https://agmetalminer.com/feed/",
    industry: "mining",
    categories: ["business", "supply-chain"],
  },
];
