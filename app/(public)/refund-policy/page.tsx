import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/legal-page";
import { getSettings } from "@/lib/settings";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Refund Policy",
  description:
    "How refunds, cancellations and defective work are handled for freelance and contract projects, including deposits, milestones and requested refunds.",
  path: "/refund-policy",
  imageTitle: "Refund Policy",
});

export default async function RefundPolicyPage() {
  const settings = await getSettings();

  return (
    <LegalPage
      title={
        <>
          Refund <span className="font-serif font-normal">policy</span>.
        </>
      }
      description="A fair, plain-language process for cancellations, deposits and work that is genuinely defective."
      currentPath="/refund-policy"
    >
      <section>
        <h2>1. What this policy covers</h2>
        <p>
          This policy applies to paid freelance or contract work agreed with{" "}
          <strong>{settings.fullName}</strong> under a written proposal or statement of work. The
          website itself does not sell products or take payments, so there is nothing to refund for
          simply browsing it.
        </p>
        <p>
          The proposal is the primary agreement. It may set different deposit, milestone or
          cancellation terms for a particular project. If it does, the proposal wins and this page
          fills in the gaps.
        </p>
      </section>

      <section>
        <h2>2. Before work starts</h2>
        <p>
          You can cancel in writing before work has started and receive a refund of any amount paid,
          less:
        </p>
        <ul>
          <li>third-party costs already bought on your behalf and approved by you;</li>
          <li>payment-processing or transfer fees that have already been charged; and</li>
          <li>any work I was asked to do before the formal start date.</li>
        </ul>
        <p>
          If nothing has been purchased or started, the refund is the full amount received. Please
          allow up to 14 business days after approval for the money to return through the original
          payment method.
        </p>
      </section>

      <section>
        <h2>3. After work has started</h2>
        <p>
          If you cancel after work has started, I will refund the portion of your payment that has
          not yet been earned. I calculate that by reference to the work completed, the milestones
          reached, time already spent and non-refundable third-party costs, and I will give you a
          short written breakdown.
        </p>
        <p>
          Work that has already been delivered and accepted is not refundable simply because you
          changed your mind, changed direction or decided not to launch. If you cancel before a
          milestone begins, amounts specifically earmarked for that future milestone are refundable
          once the completed work and costs above are accounted for.
        </p>
      </section>

      <section>
        <h2>4. Deposits and milestone payments</h2>
        <p>
          A deposit reserves time and covers the initial discovery, setup and design work. Once that
          work has begun, the deposit is generally non-refundable, except for the unearned portion
          described in section 3 or where the law requires otherwise. Completed milestone payments
          are non-refundable after the milestone has been delivered and accepted. Future milestone
          payments are handled under section 3 if the project stops.
        </p>
      </section>

      <section>
        <h2>5. Defective or incomplete work</h2>
        <p>
          If a deliverable does not match the agreed scope, or has a genuine defect, tell me in
          writing with enough detail to reproduce it. I will fix it at no extra charge within a
          reasonable time. If I cannot fix a material defect, or cannot deliver the agreed work, you
          may choose a proportionate refund for the affected part.
        </p>
        <p>
          This is about defects against the agreed scope. It does not cover new requirements, a
          change of mind, third-party outages, or problems caused by another developer, host or
          service you chose.
        </p>
      </section>

      <section>
        <h2>6. Delays and changes requested by you</h2>
        <p>
          If a project stalls because feedback, content or access is not provided, I may pause the
          work and resume when it is available. If you then cancel, the calculation in section 3
          applies. If you ask for a significant change of direction after work has started, I will
          quote the new scope before continuing; amounts already earned for the original direction
          are not refundable as a result of the change.
        </p>
      </section>

      <section>
        <h2>7. Duplicate or unauthorised payments</h2>
        <p>
          If you accidentally pay twice, or a payment is made without your authorisation, contact me
          as soon as possible. A duplicate or clearly unauthorised payment will be refunded in full
          once it is verified. Chargeback fees and currency differences are handled case by case.
        </p>
      </section>

      <section>
        <h2>8. How to request a refund</h2>
        <ol>
          <li>
            Email <a href={`mailto:${settings.email}`}>{settings.email}</a> with the subject{" "}
            <strong>&ldquo;Refund request&rdquo;</strong>.
          </li>
          <li>
            Include the project name, the payment date, the amount, the payment method and the reason
            for the request.
          </li>
          <li>
            I will acknowledge the request within a few business days and give you a decision, with
            the calculation if a partial refund is involved, within 14 days.
          </li>
          <li>
            Approved refunds are sent through the original payment method within 14 business days.
            Bank or processor delays after that are outside my control.
          </li>
        </ol>
      </section>

      <section>
        <h2>9. Chargebacks</h2>
        <p>
          Please talk to me before starting a chargeback. A chargeback can freeze the project and add
          fees for both of us. I will always try to resolve a genuine problem directly and in good
          faith.
        </p>
      </section>

      <section>
        <h2>10. Your statutory rights</h2>
        <p>
          Nothing in this policy limits rights you have under Nepali consumer protection law or any
          other law that applies to you and cannot be excluded by agreement. If a mandatory rule
          gives you a stronger remedy, that rule applies.
        </p>
      </section>

      <section>
        <h2>11. Contact</h2>
        <p>
          Questions about a payment or this policy? Email{" "}
          <a href={`mailto:${settings.email}`}>{settings.email}</a>, use the{" "}
          <Link href="/contact">contact form</Link>, or read the{" "}
          <Link href="/terms">Terms &amp; Conditions</Link> for the wider agreement.
        </p>
      </section>
    </LegalPage>
  );
}
