import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/legal-page";
import { getSettings } from "@/lib/settings";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "What personal information this portfolio collects, why it is collected, who processes it, how long it is kept, and how to exercise your rights under Nepal's privacy law.",
  path: "/privacy",
  imageTitle: "Privacy Policy",
});

export default async function PrivacyPage() {
  const settings = await getSettings();

  return (
    <LegalPage
      title={
        <>
          Privacy <span className="font-serif font-normal">policy</span>.
        </>
      }
      description="A complete account of what this site collects, why, who else processes it, and how you can access, correct or delete it."
      currentPath="/privacy"
    >
      <section>
        <h2>1. Who is responsible for your information</h2>
        <p>
          This website is a personal portfolio operated by <strong>{settings.fullName}</strong>, an
          individual software developer based in {settings.location}. I am not a registered company,
          and I do not have a data protection officer. For anything in this policy, the person
          responsible is me, and you can reach me at{" "}
          <a href={`mailto:${settings.email}`}>{settings.email}</a>.
        </p>
        <p>
          This policy covers this website and enquiries made through it. It does not cover a
          separate contract, a client&apos;s own systems, or third-party websites I link to.
        </p>
        <div className="legal-note">
          <p>
            <strong>Short version:</strong> there are no visitor accounts, no newsletter, no
            advertising trackers and no sale of data. Analytics are off until you opt in. The main
            personal information I hold is what you choose to send through the contact form.
          </p>
        </div>
      </section>

      <section>
        <h2>2. The rules I follow</h2>
        <p>
          I handle personal information with reference to Nepal&apos;s{" "}
          <strong>Individual Privacy Act, 2075 (2018)</strong>, the{" "}
          <strong>Electronic Transactions Act, 2063 (2006)</strong>, and the right to privacy in
          Article 28 of the Constitution of Nepal. Where those rules are silent, I follow the same
          principles commonly used in stronger privacy laws: collect the minimum, explain the
          purpose, keep it only as long as needed, and give people a way to see and remove it.
        </p>
        <p>
          Under the Privacy Act, personal or family information should be collected with the
          knowledge and consent of the person concerned and used for the purpose it was collected
          for. I rely on your consent when you submit the contact form or opt into analytics, and on
          the practical necessity of running and securing the site for the limited technical
          processing described below.
        </p>
      </section>

      <section>
        <h2>3. What I collect and why</h2>

        <h3>3.1 Contact form</h3>
        <p>
          If you use the contact form, I receive your <strong>name</strong>,{" "}
          <strong>email address</strong>, <strong>optional phone number</strong>,{" "}
          <strong>subject</strong> and <strong>message</strong>. I use this only to read and reply to
          your enquiry, and to keep a record if we go on to work together. The message is stored in
          my database and, when email delivery is configured, sent to my inbox through Resend. The
          form also asks you to confirm that you have read this policy before sending.
        </p>

        <h3>3.2 Optional analytics</h3>
        <p>
          Analytics are <strong>off by default</strong>. If you choose &ldquo;Accept analytics&rdquo;,
          the site may record:
        </p>
        <ul>
          <li>the page path you visited and the referring page or site;</li>
          <li>an approximate country supplied by the hosting network;</li>
          <li>a general device, browser and operating-system label;</li>
          <li>the time of the visit; and</li>
          <li>
            a random identifier stored in the first-party <code>kd_vid</code> cookie, so returning
            visits can be recognised.
          </li>
        </ul>
        <p>
          This data is <strong>pseudonymous, not anonymous</strong>. The identifier is random and
          does not contain your name, but it can link visits from the same browser over time, and
          combined with other records it could potentially identify a person. That is why it is
          optional and why you can withdraw at any time. I do not record your full IP address in the
          analytics database and I do not build advertising profiles.
        </p>

        <h3>3.3 Security and anti-spam</h3>
        <p>
          When you load a page or submit the form, the hosting and security providers may process
          technical request data such as your IP address, browser headers and requested URL to
          deliver the page and block abuse. My own rate limiter sees your IP address in memory for a
          short period; it is not written to the analytics database. The contact page uses{" "}
          <strong>Cloudflare Turnstile</strong> to tell humans from bots. Turnstile may collect
          browser and device signals, and I send your IP address to Cloudflare when verifying the
          challenge, as described in{" "}
          <a
            href="https://www.cloudflare.com/privacypolicy/"
            target="_blank"
            rel="noreferrer noopener"
          >
            Cloudflare&apos;s privacy policy
          </a>
          .
        </p>

        <h3>3.4 Control room</h3>
        <p>
          The private control room is for me only. It does not create visitor accounts. When I sign
          in, a signed, HTTP-only session cookie is set and my account email and a bcrypt password
          hash are stored in the database. Visitor data is not used for this.
        </p>

        <h3>3.5 What I do not collect</h3>
        <p>
          I do not run advertising networks, cross-site behavioural tracking, session recording,
          fingerprinting scripts or newsletter sign-ups. I do not knowingly collect information from
          children under 16, and the site is not directed at them.
        </p>
      </section>

      <section>
        <h2>4. Cookies and local storage</h2>
        <p>
          The site uses a small number of first-party cookies and browser-storage entries. Some are
          strictly necessary; the analytics cookie is optional. The{" "}
          <Link href="/cookies">Cookie Policy</Link> lists each one, its purpose and its lifetime,
          and explains how to change your choice.
        </p>
      </section>

      <section>
        <h2>5. Who else processes the data</h2>
        <p>
          I use service providers to run the site. They process data on my instructions or as
          independent controllers for their own security and operations, under their own terms.
        </p>
        <div className="legal-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Provider</th>
                <th>Purpose</th>
                <th>Data involved</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Vercel</td>
                <td>Hosting, content delivery and request routing</td>
                <td>Request logs, IP address, approximate location headers, user agent</td>
              </tr>
              <tr>
                <td>MongoDB Atlas</td>
                <td>Database for messages, visits and site content</td>
                <td>Contact details, message text, pseudonymous visit records</td>
              </tr>
              <tr>
                <td>Cloudinary</td>
                <td>Image and media delivery</td>
                <td>Request data and IP address when media is loaded</td>
              </tr>
              <tr>
                <td>Resend</td>
                <td>Delivering contact-form email to me</td>
                <td>Name, email address, subject and message</td>
              </tr>
              <tr>
                <td>Cloudflare Turnstile</td>
                <td>Spam and bot protection on the contact form</td>
                <td>IP address, browser and device signals, challenge token</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          These providers may store or process data outside Nepal, including in the United States
          and other regions where they operate. By using the contact form or opting into analytics,
          you understand that this transfer is necessary to provide the service. I do not sell
          personal information, and I do not share it for advertising. I may disclose information if
          Nepali law requires it, or to protect the site and its visitors from abuse.
        </p>
      </section>

      <section>
        <h2>6. How long I keep it</h2>
        <ul>
          <li>
            <strong>Contact messages:</strong> up to 24 months after our last exchange, unless an
            ongoing project, a legal obligation or an accounting need justifies keeping them longer.
          </li>
          <li>
            <strong>Visit records:</strong> up to 12 months from the visit, then deleted by an
            automatic cleanup.
          </li>
          <li>
            <strong>Analytics identifier (<code>kd_vid</code>):</strong> up to 12 months, and removed
            immediately if you withdraw analytics consent.
          </li>
          <li>
            <strong>Consent record (<code>kd_consent</code>):</strong> 180 days, so I can remember
            your choice without asking on every page.
          </li>
          <li>
            <strong>Hosting and provider logs:</strong> controlled by the providers listed above and
            kept for their own security and operational periods.
          </li>
        </ul>
      </section>

      <section>
        <h2>7. Your rights</h2>
        <p>Subject to Nepali law and reasonable verification of your identity, you can ask me to:</p>
        <ul>
          <li>confirm whether I hold personal information about you and give you a copy;</li>
          <li>correct information that is inaccurate or incomplete;</li>
          <li>delete information I no longer need;</li>
          <li>withdraw consent to analytics, which stops future collection and removes the identifier;</li>
          <li>explain how your information has been used or shared; and</li>
          <li>restrict or object to a particular use, where the law allows it.</li>
        </ul>
        <p>
          Email <a href={`mailto:${settings.email}`}>{settings.email}</a> with the subject{" "}
          <strong>&ldquo;Data request&rdquo;</strong> and enough detail for me to find the record.
          I aim to respond within 30 days. I may ask a question or two to confirm that the request
          is really yours, and I may need to keep a minimal record of the request itself. There is
          normally no fee.
        </p>
        <p>
          If you are unhappy with my response, you can raise the matter with the relevant Nepali
          authority responsible for privacy or with a court. I would appreciate the chance to fix it
          first.
        </p>
      </section>

      <section>
        <h2>8. Security</h2>
        <p>
          The site is served over HTTPS. Admin passwords are hashed with bcrypt, sessions use
          signed, HTTP-only cookies, and access to the database and admin area is limited to me.
          Messages and visit records are held in a managed database with access controls. No system
          is perfectly secure, so I keep the data collected to a minimum and review access when
          something changes.
        </p>
      </section>

      <section>
        <h2>9. Changes to this policy</h2>
        <p>
          I will update this page when my practices change, and the date at the top will change with
          it. If a change materially affects what is collected or why, I will make that clear on the
          site rather than quietly editing the text.
        </p>
      </section>

      <section>
        <h2>10. Contact</h2>
        <p>
          Questions, corrections or deletion requests: email{" "}
          <a href={`mailto:${settings.email}`}>{settings.email}</a> or use the{" "}
          <Link href="/contact">contact form</Link>. I read every message personally.
        </p>
      </section>
    </LegalPage>
  );
}
