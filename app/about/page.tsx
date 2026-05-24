import PageLayout from "@/components/PageLayout";
import { RSS_SOURCES } from "@/lib/sources";
import { INDUSTRIES } from "@/lib/categories";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Process Industries News by Juan Carlos",
};

export default function AboutPage() {
  return (
    <PageLayout title="About">
      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">What is this?</h2>
        <p>
          Process Industries News is a personal news aggregator built for professionals
          in chemical, food & beverage, oil & gas, agriculture, and mining who want one
          place to track everything happening across their sectors. Instead of visiting
          dozens of publications every morning, this site pulls the latest headlines
          from relevant sources and organizes them by industry and category: Business &
          Markets, R&D & Innovation, Regulatory & Compliance, Workforce, Investments,
          AI & Digitalization, Sustainability & ESG, and Supply Chain & Operations.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">Industries covered</h2>
        <ul className="list-disc list-inside space-y-1">
          {INDUSTRIES.map((ind) => (
            <li key={ind.id} className="text-zinc-600">{ind.label}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">Who built it?</h2>
        <p>
          This site was built by Juan Carlos Penafiel Suarez, a Biotech Engineer based
          in Munich. It is a personal project, not a commercial product. No ads, no
          tracking, no accounts — just news.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">How does it work?</h2>
        <p>
          The site reads public RSS feeds from major industry publications every 10 minutes.
          Each article is scored against a keyword list and automatically assigned to the
          most relevant category. No AI model is used for categorization — it is
          keyword-based and fully transparent.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">News sources</h2>
        <ul className="list-disc list-inside space-y-1">
          {RSS_SOURCES.map((source) => (
            <li key={source.name} className="text-zinc-600">
              {source.name}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-zinc-500 text-xs">
          All content belongs to its respective publishers. This site links directly
          to original articles and does not reproduce full content.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">Contact</h2>
        <p>
          Questions or source suggestions? Reach out at{" "}
          <a
            href="mailto:info@juancarlosps.com"
            className="text-blue-600 hover:underline"
          >
            info@juancarlosps.com
          </a>
        </p>
      </section>
    </PageLayout>
  );
}
