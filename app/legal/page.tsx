import PageLayout from "@/components/PageLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal Notice — Process Industries News by Juan Carlos",
};

export default function LegalPage() {
  return (
    <PageLayout title="Legal Notice / Impressum">
      <p className="text-xs text-zinc-500">
        Information according to § 5 TMG (Telemediengesetz) and § 55 Abs. 2 RStV.
      </p>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">Responsible for this website</h2>
        <p>
          Juan Carlos Penafiel Suarez<br />
          Stöberlstraße 2<br />
          80687 Munich<br />
          Germany
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">Contact</h2>
        <p>
          Email:{" "}
          <a href="mailto:info@juancarlosps.com" className="text-blue-600 hover:underline">
            info@juancarlosps.com
          </a>
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">
          Responsible for content (§ 55 Abs. 2 RStV)
        </h2>
        <p>
          Juan Carlos Penafiel Suarez<br />
          Stöberlstraße 2<br />
          80687 Munich<br />
          Germany
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">Purpose of this website</h2>
        <p>
          This is a non-commercial, personal website that aggregates publicly available
          news headlines from third-party RSS feeds across the chemical, food & beverage,
          oil & gas, agriculture, and mining industries. No content is reproduced in full
          — all articles link directly to the original publisher.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">Disclaimer</h2>
        <p>
          All news content displayed on this site is sourced from third-party RSS feeds
          and remains the intellectual property of the respective publishers. This site
          makes no claims of ownership over any third-party content. Links to external
          websites are provided for informational purposes only; we have no control over
          the content of those sites and accept no responsibility for them.
        </p>
        <p>
          The categorization of articles is automated and may occasionally be inaccurate.
          This site is not intended as financial, technical, or legal advice.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">Hosting</h2>
        <p>
          This website is hosted at juancarlos.ps. The hosting provider processes
          standard server log data (IP address, access time, browser type) as part
          of normal operations. See the{" "}
          <a href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</a>{" "}
          for details.
        </p>
      </section>

      <p className="text-xs text-zinc-400">Last updated: May 2026</p>
    </PageLayout>
  );
}
