import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/legal-page";
import { CookieSettingsButton } from "@/components/shared/cookie-settings-button";
import { getSettings } from "@/lib/settings";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cookie Policy",
  description:
    "Every cookie and browser-storage entry this site uses, what it does, how long it lasts, and how to accept, reject or withdraw analytics consent.",
  path: "/cookies",
  imageTitle: "Cookie Policy",
});

export default async function CookiePolicyPage() {
  const settings = await getSettings();

  return (
    <LegalPage
      title={
        <>
          Cookie <span className="font-serif font-normal">policy</span>.
        </>
      }
      description="The small amount of storage this site uses, why each entry exists, and how to change your mind."
      currentPath="/cookies"
    >
      <section>
        <h2>1. The short version</h2>
        <p>
          This site does not use advertising or cross-site tracking cookies. It uses a few
          first-party entries to remember your theme, record your analytics choice, and — if you opt
          in — count page visits. Analytics are <strong>off by default</strong> and are only switched
          on by an explicit choice.
        </p>
        <p>
          You can change your choice at any time with{" "}
          <CookieSettingsButton className="font-medium text-brand underline underline-offset-2 hover:text-brand/80" />{" "}
          or through the cookie controls in your browser. There is no penalty for saying no.
        </p>
      </section>

      <section>
        <h2>2. How consent works</h2>
        <p>
          On your first visit, a small banner offers two equally weighted choices:{" "}
          <strong>Accept analytics</strong> or <strong>Reject analytics</strong>. Closing or ignoring
          the banner does not count as consent. Your decision is stored in the{" "}
          <code>kd_consent</code> cookie for 180 days, and the server checks that cookie before it
          accepts any analytics request.
        </p>
        <p>
          If you withdraw consent, future analytics requests are refused server-side and the
          <code>kd_vid</code> identifier is expired. Withdrawing does not remove the strictly
          necessary consent record itself, because that record is how the site knows you said no. It
          expires after 180 days or when you clear it.
        </p>
      </section>

      <section>
        <h2>3. First-party cookies</h2>
        <div className="legal-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Purpose</th>
                <th>Lifetime</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>kd_consent</code></td>
                <td>Strictly necessary</td>
                <td>
                  Remembers whether you accepted or rejected optional analytics, and when you
                  decided. It is a versioned record, not a tracking identifier.
                </td>
                <td>180 days</td>
              </tr>
              <tr>
                <td><code>kd_vid</code></td>
                <td>Analytics (optional)</td>
                <td>
                  A random identifier so repeat visits can be recognised without storing your name
                  or IP address in the analytics database. Set only after you accept analytics; an
                  older identifier from the previous consent version is removed when you choose
                  essential-only.
                </td>
                <td>12 months, or until consent is withdrawn</td>
              </tr>
              <tr>
                <td><code>kd_session</code></td>
                <td>Strictly necessary (owner only)</td>
                <td>
                  Signed, HTTP-only session for the private control room. It is not set for ordinary
                  visitors.
                </td>
                <td>Session / short-lived</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>4. Browser storage</h2>
        <p>
          The site uses local storage for your light/dark theme preference and session storage for
          one-per-session visit markers. These are first-party, are not sent to third parties, and
          the analytics markers are only written when analytics consent is active.
        </p>
        <ul>
          <li>
            <strong>Theme preference</strong> — remembers whether you chose light, dark or system.
            This is treated as a necessary preference.
          </li>
          <li>
            <strong><code>kd-view:*</code> and <code>kd-post-view:*</code></strong> — short-lived
            session markers that prevent the same page view being counted twice in one browser
            session. Analytics only.
          </li>
          <li>
            <strong>Legacy <code>kd-consent</code> local value</strong> — the previous plain-string
            consent record is deleted by the current banner, because it lacked a timestamp and
            version.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Third-party services</h2>
        <p>
          The contact page loads <strong>Cloudflare Turnstile</strong> to block spam. Cloudflare may
          set its own security cookies or read device signals while the widget is active, under its
          own{" "}
          <a
            href="https://www.cloudflare.com/privacypolicy/"
            target="_blank"
            rel="noreferrer noopener"
          >
            privacy policy
          </a>
          . Hosting (Vercel), the database (MongoDB Atlas), media delivery (Cloudinary) and email
          delivery (Resend) process request data to provide their services but do not set tracking
          cookies through this site.
        </p>
        <p>
          Embedded or linked content from Spotify, GitHub, LinkedIn, X, Instagram or Wikimedia
          Commons is governed by those sites. This site does not embed advertising pixels or social
          media tracking scripts.
        </p>
      </section>

      <section>
        <h2>6. Managing cookies in your browser</h2>
        <p>
          You can block or delete cookies in your browser settings. Blocking strictly necessary
          cookies may affect the control room or prevent the site from remembering your consent
          choice. Useful controls:
        </p>
        <ul>
          <li>Chrome: Settings → Privacy and security → Third-party cookies / Site data</li>
          <li>Firefox: Settings → Privacy &amp; Security → Cookies and Site Data</li>
          <li>Safari: Settings → Privacy → Manage Website Data</li>
          <li>Edge: Settings → Cookies and site permissions</li>
        </ul>
        <p>
          Because analytics are off unless you opt in, the site does not need to detect Do Not Track
          or Global Privacy Control signals to suppress tracking. If you have previously opted in and
          want to stop, use the cookie settings control above.
        </p>
      </section>

      <section>
        <h2>7. Changes and contact</h2>
        <p>
          If the cookies used by the site change, I will update this page and the date at the top.
          Questions about cookies or consent can go to{" "}
          <a href={`mailto:${settings.email}`}>{settings.email}</a>. For the wider picture of how
          personal information is handled, see the <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
