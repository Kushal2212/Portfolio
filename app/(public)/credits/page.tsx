import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/legal-page";
import { getSettings } from "@/lib/settings";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Credits & Licences",
  description:
    "Attribution for the fonts, icons, photographs and open-source software used on this portfolio, plus how to request a correction or takedown.",
  path: "/credits",
  imageTitle: "Credits & Licences",
});

export default async function CreditsPage() {
  const settings = await getSettings();

  return (
    <LegalPage
      title={
        <>
          Credits &amp; <span className="font-serif font-normal">licences</span>.
        </>
      }
      description="Who made what, which licence applies, and how to ask for a correction or takedown."
      currentPath="/credits"
    >
      <section>
        <h2>1. The site</h2>
        <p>
          Design, code and original writing by <strong>{settings.fullName}</strong>, unless a
          section says otherwise. The site is a personal portfolio, not a template marketplace. The
          source is not offered under an open-source licence, so the code remains all rights
          reserved even where the libraries it depends on are open source.
        </p>
      </section>

      <section>
        <h2>2. Fonts</h2>
        <p>
          All typefaces are served from this site rather than loaded from a third-party font CDN.
        </p>
        <div className="legal-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Typeface</th>
                <th>Used for</th>
                <th>Licence</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Bricolage Grotesque</td>
                <td>Display and headings</td>
                <td>SIL Open Font License 1.1</td>
              </tr>
              <tr>
                <td>Geist and Geist Mono</td>
                <td>Body text and code/labels</td>
                <td>SIL Open Font License 1.1</td>
              </tr>
              <tr>
                <td>Instrument Serif</td>
                <td>Editorial accents</td>
                <td>SIL Open Font License 1.1</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The SIL Open Font License permits use, study, modification and redistribution of the font
          software. The font names themselves are not relicensed, and the fonts are not sold
          separately here.
        </p>
      </section>

      <section>
        <h2>3. Icons</h2>
        <p>
          Interface icons come from <strong>Lucide</strong>, used under the ISC licence. Tech-stack
          brand marks come from <strong>Simple Icons</strong>, used under CC0 1.0. Some custom
          SVG artwork — including the cricket and football marks on the{" "}
          <Link href="/interests">Interests</Link> page — was drawn for this site. Brand names and
          logos remain trademarks of their owners and are used only to identify the tools.
        </p>
      </section>

      <section>
        <h2>4. Photography</h2>
        <p>
          Most portrait, studio, travel and project photographs on the site are my own work and are
          covered by the site&apos;s copyright. Two photographs in the &ldquo;Sporting loyalties&rdquo;
          section come from Wikimedia Commons:
        </p>
        <div className="legal-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Author</th>
                <th>Licence</th>
                <th>Source</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>South Africa cricket team, 2008</td>
                <td>PaddyBriggs</td>
                <td>Public domain</td>
                <td>
                  <a
                    href="https://commons.wikimedia.org/wiki/File:South_African_Cricket_team_2008.jpg"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Wikimedia Commons
                  </a>
                </td>
              </tr>
              <tr>
                <td>Brazil national football team</td>
                <td>Hanson K Joseph</td>
                <td>
                  <a
                    href="https://creativecommons.org/licenses/by-sa/4.0/"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    CC BY-SA 4.0
                  </a>
                </td>
                <td>
                  <a
                    href="https://commons.wikimedia.org/wiki/File:Brazil_national_Team_,photos_by_Hanson.jpg"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Wikimedia Commons
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Both files were cropped and re-encoded as WebP for this site. The Brazil derivative remains
          available under CC BY-SA 4.0. The credit and licence are also shown next to the images on
          the page itself.
        </p>
      </section>

      <section>
        <h2>5. Album artwork, screenshots and client work</h2>
        <p>
          Album covers, artist images, project screenshots, client logos and other third-party marks
          remain the property of their respective owners. They are shown for identification,
          commentary or portfolio purposes, not as an endorsement. If you own a work and would like it
          credited differently or removed, email me and I will act promptly.
        </p>
      </section>

      <section>
        <h2>6. Open-source software</h2>
        <p>
          This site is built with open-source tools, including Next.js (MIT), React (MIT), Tailwind
          CSS (MIT), Prisma (Apache-2.0), Radix UI (MIT), Motion (MIT), Recharts (MIT), Zod (MIT),
          Lucide (ISC) and Sharp (Apache-2.0). The full dependency list and exact versions are in the
          project&apos;s <code>package.json</code>; each package keeps its own licence and copyright
          notice.
        </p>
        <p>
          I am grateful to the maintainers of these projects. Their licences apply to their software,
          not to the design, text or images of this site.
        </p>
      </section>

      <section>
        <h2>7. Content and quoting</h2>
        <p>
          Blog posts, notes, photographs and page copy are © {new Date().getFullYear()}{" "}
          {settings.fullName}, all rights reserved. Short quotations with a visible link back are
          welcome. Republishing whole articles, using the content commercially, or feeding it into a
          product without permission is not.
        </p>
      </section>

      <section>
        <h2>8. Corrections and takedowns</h2>
        <p>
          If something is misattributed, licensed incorrectly or should not be public, email{" "}
          <a href={`mailto:${settings.email}`}>{settings.email}</a> with the page and the item. I will
          verify the request and either correct the credit, replace the asset or remove it. For
          copyright complaints, include enough information to identify the work and your connection
          to it.
        </p>
        <p>
          See also the <Link href="/terms">Terms &amp; Conditions</Link> and{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
