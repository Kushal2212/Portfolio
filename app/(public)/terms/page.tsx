import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/legal-page";
import { getSettings } from "@/lib/settings";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description:
    "The terms that apply to this portfolio website and to freelance or contract work agreed with Kushal Dahal.",
  path: "/terms",
  imageTitle: "Terms & Conditions",
});

export default async function TermsPage() {
  const settings = await getSettings();

  return (
    <LegalPage
      title={
        <>
          Terms &amp; <span className="font-serif font-normal">conditions</span>.
        </>
      }
      description="The ground rules for using this site, and for any paid work we agree to do together."
      currentPath="/terms"
    >
      <section>
        <h2>1. Who these terms are between</h2>
        <p>
          This website is operated by <strong>{settings.fullName}</strong>, an individual software
          developer based in {settings.location}. In these terms, &ldquo;I&rdquo; and
          &ldquo;me&rdquo; mean Kushal Dahal, and &ldquo;you&rdquo; means the person using the site
          or engaging me for work. You can contact me at{" "}
          <a href={`mailto:${settings.email}`}>{settings.email}</a>.
        </p>
        <p>
          By using the site, you agree to these terms. If you do not agree, please do not use the
          site. If you are agreeing on behalf of a company, you confirm that you are allowed to do
          so.
        </p>
      </section>

      <section>
        <h2>2. Using this site</h2>
        <p>You may read, browse and share links to the site. You must not:</p>
        <ul>
          <li>use it for anything unlawful, fraudulent or harmful;</li>
          <li>attempt to gain access to the control room, database or another person&apos;s data;</li>
          <li>interfere with the site, overload it, or bypass rate limits and security checks;</li>
          <li>
            scrape or republish substantial parts of the content, or present it as your own; or
          </li>
          <li>use my name, logo or likeness in a way that suggests endorsement without permission.</li>
        </ul>
        <p>
          I may change, suspend or remove any part of the site at any time. The site is provided for
          information and portfolio purposes, not as a guaranteed service.
        </p>
      </section>

      <section>
        <h2>3. Content and intellectual property</h2>
        <p>
          Unless stated otherwise, the text, design, code and original images on this site are owned
          by me and protected by copyright. You may quote a short passage with a clear link back to
          the page, and you may share links freely. You may not copy the site wholesale, resell it,
          or use the content to train or populate a commercial product without written permission.
        </p>
        <p>
          Some images, fonts and icons are used under open licences or with attribution. See{" "}
          <Link href="/credits">Credits &amp; licences</Link> for the details. Client logos, album
          artwork, screenshots and third-party marks remain the property of their owners and are
          shown for identification, commentary or portfolio purposes only.
        </p>
      </section>

      <section>
        <h2>4. Enquiries are not a contract</h2>
        <p>
          Sending a message, receiving a reply or reading a price range on this site does not create
          a contract. Paid work starts only when we both agree in writing on a proposal or statement
          of work that sets out the scope, fee, timeline, deliverables and payment schedule. If
          anything on this website conflicts with that document, the signed or written proposal
          controls.
        </p>
      </section>

      <section>
        <h2>5. Freelance and contract work</h2>
        <h3>5.1 Scope</h3>
        <p>
          Every project is quoted for a defined scope. A quote is not an open-ended promise to build
          anything related to the idea. Work outside the agreed scope is discussed and quoted
          separately before it starts. Timelines are estimates made in good faith and depend on
          timely feedback, content and access from you.
        </p>
        <h3>5.2 Your responsibilities</h3>
        <p>
          You agree to provide accurate information, the content and assets needed for the work, and
          timely decisions and feedback. You confirm that you have the rights to any material you
          send me and that it does not infringe someone else&apos;s rights.
        </p>
        <h3>5.3 Revisions and acceptance</h3>
        <p>
          The proposal states how many revision rounds are included. Additional rounds or changes of
          direction may be quoted separately. A deliverable is treated as accepted when you confirm
          it in writing, use it in production, or do not raise a specific defect within seven days
          of delivery, whichever happens first.
        </p>
      </section>

      <section>
        <h2>6. Fees, invoicing and payment</h2>
        <p>
          Fees, currency, taxes and the payment schedule are set out in the proposal. Unless we
          agree otherwise, work begins after any deposit has been received. Invoices are due on the
          date shown. If a payment is late, I may pause work and charge reasonable costs caused by
          the delay. You are responsible for any taxes that apply in your jurisdiction, other than
          taxes on my own income.
        </p>
        <p>
          Third-party costs such as domains, hosting, paid APIs, stock assets or app-store fees are
          either paid by you directly or recharged at cost with your approval. They are not part of
          my fee.
        </p>
      </section>

      <section>
        <h2>7. Intellectual property in deliverables</h2>
        <p>
          When you have paid in full, you own the custom work created specifically for you under the
          proposal, excluding third-party components and any pre-existing tools, libraries or
          templates I bring to the project. Those remain mine or their owners&apos; and are licensed
          to you on the terms stated in the proposal.
        </p>
        <p>
          Unless we agree otherwise in writing, I may show the finished work, screenshots and a
          general description in my portfolio. I will not publish confidential material, source code
          or private business information. You can ask me to exclude a project from my portfolio,
          and I will respect that.
        </p>
      </section>

      <section>
        <h2>8. Confidentiality</h2>
        <p>
          I will keep non-public information you share with me confidential and use it only for the
          project. This does not apply to information that is already public, that you tell me to
          share, or that I am required to disclose by law. You should not send passwords or sensitive
          personal data through the public contact form.
        </p>
      </section>

      <section>
        <h2>9. Warranties and disclaimers</h2>
        <p>
          I will perform paid work with reasonable skill and care and in line with the agreed scope.
          The website itself is provided &ldquo;as is&rdquo;. I do not promise that it will always be
          available, error-free, or that any information on it is complete or current.
        </p>
        <p>
          For client work, I do not guarantee traffic, search rankings, sales, funding, engagement
          or any other business outcome. I also do not guarantee that third-party platforms will
          approve an app, keep an API available, or continue to operate on the same terms.
        </p>
      </section>

      <section>
        <h2>10. Limitation of liability</h2>
        <p>
          To the fullest extent allowed by Nepali law, my total liability arising from a project is
          limited to the fees you paid me for that project in the six months before the claim. I am
          not liable for indirect or consequential losses, including lost profits, lost data, lost
          opportunities or reputational harm, even if I was told they were possible.
        </p>
        <p>
          Nothing in these terms excludes liability that cannot lawfully be excluded, including
          liability for fraud or for death or personal injury caused by negligence. If you are a
          consumer, your statutory rights under Nepali consumer law are not affected.
        </p>
      </section>

      <section>
        <h2>11. Suspension and termination</h2>
        <p>
          Either of us may end a project in writing if the other seriously breaches the agreement
          and does not fix it within a reasonable period. I may also stop work if a payment is
          seriously overdue or if a request would require me to do something unlawful or unethical.
          If a project ends, you pay for work completed and approved up to that point, and I hand
          over the work that has been paid for. Refunds are handled under the{" "}
          <Link href="/refund-policy">Refund Policy</Link>.
        </p>
      </section>

      <section>
        <h2>12. Refunds and privacy</h2>
        <p>
          Refunds for paid work are governed by the <Link href="/refund-policy">Refund Policy</Link>.
          How I handle personal information is explained in the{" "}
          <Link href="/privacy">Privacy Policy</Link>, and cookies are explained in the{" "}
          <Link href="/cookies">Cookie Policy</Link>.
        </p>
      </section>

      <section>
        <h2>13. Links to other sites</h2>
        <p>
          The site links to GitHub, LinkedIn, X, Instagram, Spotify, Wikimedia Commons and other
          third-party sites. Those sites have their own terms and privacy practices. I am not
          responsible for their content, availability or how they handle your information.
        </p>
      </section>

      <section>
        <h2>14. Governing law and disputes</h2>
        <p>
          These terms are governed by the laws of Nepal. If something goes wrong, please email me
          first and we will try to resolve it in good faith within 30 days. If we cannot, the dispute
          may be brought before the courts of Nepal. Nothing here prevents you from using a consumer
          complaint process that applies to you.
        </p>
      </section>

      <section>
        <h2>15. Changes to these terms</h2>
        <p>
          I may update these terms when the site or my services change. The date at the top shows the
          current version. Changes apply from the date they are published, and do not retroactively
          change a proposal we have already agreed in writing.
        </p>
      </section>

      <section>
        <h2>16. Contact</h2>
        <p>
          Questions about these terms? Email{" "}
          <a href={`mailto:${settings.email}`}>{settings.email}</a> or use the{" "}
          <Link href="/contact">contact form</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
