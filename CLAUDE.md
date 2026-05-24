@AGENTS.md

# ProcessIndustriesNews

## Project Overview
A personal news aggregator website for process industries professionals. Displays the latest industry news organized by industry and category tabs. Built to complement the separate LifeSciencesNews site — covers Chemical, Food & Beverage, Oil & Gas, Agriculture, and Mining & Metals.

**Live URL:** processindustries.juancarlos.ps — deployed on Vercel (GitHub repo: cpfiel87/process-industries-news)

## Industries Covered
1. **Chemical** — specialty chemicals, fine chemicals, petrochemicals, agrochemicals, polymer chemistry
2. **Food & Beverage** — food manufacturing, food tech, food safety, ingredients, nutrition, beverage
3. **Oil, Gas & Energy** — upstream/downstream oil & gas, LNG, refining, energy transition, renewables
4. **Agriculture & AgriTech** — precision farming, crop science, agrochemicals, food supply chain, agri-tech
5. **Mining & Metals** — mining, mineral processing, steel, aluminum, critical minerals, battery materials

## Categories (Tabs — same across all industries)
1. **Business & Markets** — stocks, earnings, M&A, IPOs, commodity prices, funding, investments, workforce, leadership
2. **R&D & Innovation** — new processes, materials, product launches, scientific breakthroughs, patents
3. **Regulatory & Compliance** — EPA, OSHA, REACH, ISO standards, environmental permits, enforcement
4. **AI & Digitalization** — Industry 4.0, IoT, digital twins, AI/ML in operations, automation
5. **Supply Chain & Operations** — logistics, plant shutdowns, capacity expansions, raw materials, procurement

## Tech Stack
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS (no CSS modules)
- **News Sources:** RSS feeds + NewsAPI.org
- **Runtime:** Node.js

## Project Architecture
```
app/
  page.tsx               # Home page — client component, industry + tab state
  layout.tsx             # Root layout
  api/
    news/
      route.ts           # API route: fetch + cache aggregated news (revalidate: 10 min)
components/
  IndustryNav.tsx        # Top-level industry selector
  TabNav.tsx             # Category tab navigation bar with article counts
  NewsCard.tsx           # Individual article card with lazy image loading
  NewsFeed.tsx           # Paginated list of NewsCards (24 per page)
lib/
  sources.ts             # RSS feed URLs per industry and category
  fetchNews.ts           # RSS parser, date parsing, deduplication, 5-day filter
  categorize.ts          # Keyword-based article categorization (industry + category)
  categories.ts          # Category and industry definitions
config/
  categories.json        # Category keyword arrays per industry
.env.local               # Environment variables (not committed)
```

## Dev Commands
```bash
npm run dev      # Start local dev server at http://localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint check
```

## Environment Variables
```
NEWSAPI_KEY=      # NewsAPI.org API key — optional, broadens coverage
                  # Free tier: 100 requests/day (developer plan)
```

## News Sources (RSS Feeds)
All feeds are verified to return articles publicly (no paywall).

### Chemical
| Source | Focus |
|---|---|
| Chemical Engineering | R&D, Supply Chain, AI |
| Chemeurope | Business, R&D, Regulatory |
| Process Worldwide | Supply Chain, R&D, Sustainability |
| ScienceDaily Chemistry | R&D, AI |
| Phys.org Chemistry | R&D, Investments |

### Food & Beverage
| Source | Focus |
|---|---|
| Food Dive | Business, Regulatory, Investments |
| Food Safety News | Regulatory |
| Grocery Dive | Business, Supply Chain |
| Food Engineering | R&D, AI, Supply Chain |
| The Food Institute | Business, Investments |
| Just Food | Business, Supply Chain, Regulatory |

### Oil, Gas & Energy
| Source | Focus |
|---|---|
| Rigzone | Business, Workforce |
| Energy Monitor | Sustainability, Investments, Business |
| OilPrice.com | Business, Supply Chain, Investments |
| Offshore Technology | R&D, Supply Chain, AI |
| CleanTechnica | Sustainability, R&D, Investments |
| Power Magazine | R&D, Supply Chain, Regulatory |

### Agriculture & AgriTech
| Source | Focus |
|---|---|
| AgFunder News | Investments, AI, Business |
| CropLife | Regulatory, R&D, Business |
| Farm Journal | Business, Supply Chain |
| AG Daily | Business, R&D, Sustainability |
| Precision AG | AI, R&D, Supply Chain |

### Mining & Metals
| Source | Focus |
|---|---|
| Mining.com | Business, Investments, Sustainability |
| International Mining | R&D, AI, Supply Chain |
| NS Energy Mining | Business, Sustainability |
| Mining Technology | R&D, Regulatory, Supply Chain |
| MetalMiner | Business, Supply Chain, Investments |

## Category → Keywords Mapping
Used by `lib/categorize.ts` to route articles to the correct tab:

- **Business & Markets:** stock, earnings, revenue, market, commodity, acquisition, merger, IPO, funding, investment, capex, venture capital, private equity, grant, layoff, hiring, CEO, CFO, executive, leadership, restructure
- **R&D & Innovation:** research, discovery, innovation, patent, breakthrough, laboratory, compound, catalyst, synthesis, formulation, new material, novel process
- **Regulatory & Compliance:** EPA, OSHA, REACH, regulation, permit, compliance, enforcement, fine, violation, ISO, certification, FDA, USDA, directive, recall
- **AI & Digitalization:** artificial intelligence, machine learning, digital twin, Industry 4.0, IoT, automation, smart factory, predictive, analytics, algorithm, SCADA, MES
- **Supply Chain & Operations:** supply chain, logistics, plant, capacity, shutdown, procurement, raw material, inventory, distribution, manufacturing, production, feedstock

## Code Conventions
- TypeScript strict mode enabled
- Tailwind CSS for all styling — no inline styles, no CSS modules
- Server Components by default; use `"use client"` only when needed
- News data fetched server-side with Next.js `revalidate` for caching
- Keep `lib/` functions pure and independently testable
- Industry is a top-level filter; category is secondary — both stored in page state

## Deployment
1. **Local:** `npm run dev` → http://localhost:3000
2. **Production:** Vercel — auto-deploys on push to `main` (repo: cpfiel87/process-industries-news)
   - Set `NEWSAPI_KEY` in Vercel environment variables
   - Target domain: processindustries.juancarlos.ps
