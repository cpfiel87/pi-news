import PageLayout from "@/components/PageLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Process Industries News by Juan Carlos",
};

export default function PrivacyPage() {
  return (
    <PageLayout title="Privacy Policy">
      <p className="text-xs text-zinc-500">
        Last updated: May 2026. This policy applies to processindustries.juancarlos.ps.
      </p>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">Summary</h2>
        <p>
          This website does not collect, store, or sell any personal data. There are
          no user accounts, no contact forms, no cookies, and no third-party tracking
          scripts. You can use this site completely anonymously.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">Data we do NOT collect</h2>
        <ul className="list-disc list-inside space-y-1 text-zinc-600">
          <li>No cookies or local storage (beyond what the browser itself uses)</li>
          <li>No analytics or tracking pixels</li>
          <li>No advertising networks</li>
          <li>No user accounts or registration</li>
          <li>No contact forms or submitted data</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">Server logs</h2>
        <p>
          Like all web servers, our hosting provider automatically records standard
          access logs when you visit this site. These logs may include your IP address,
          browser type, operating system, referring URL, and the time of your visit.
          This data is used solely for security monitoring and troubleshooting, is not
          linked to any personal identity, and is retained for a limited period as
          determined by the hosting provider.
        </p>
        <p>
          Responsible for hosting: Juan Carlos Penafiel Suarez, Stöberlstraße 2, 80687 Munich, Germany.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">External links</h2>
        <p>
          This site displays headlines that link to external news websites. When you
          click a link and visit one of those sites, their own privacy policies apply.
          We have no control over their data practices and accept no responsibility for them.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">RSS feeds</h2>
        <p>
          To display news, our server fetches public RSS feeds from third-party publishers.
          These requests are made from our server — your browser does not directly contact
          those publishers when loading the news feed. No information about you is included
          in these requests.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">Your rights (GDPR)</h2>
        <p>
          If you are located in the European Union, you have rights under the General Data
          Protection Regulation (GDPR) including the right to access, correct, or delete
          any personal data held about you. Since we do not collect personal data, there
          is typically nothing to access or delete. If you have a concern, contact us at:
        </p>
        <p>
          <a href="mailto:info@juancarlosps.com" className="text-blue-600 hover:underline">
            info@juancarlosps.com
          </a>
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-zinc-900 mb-2">Changes to this policy</h2>
        <p>
          If this policy changes, the updated version will be posted on this page with
          a revised date. We do not notify users of changes since we do not collect
          contact information.
        </p>
      </section>
    </PageLayout>
  );
}
