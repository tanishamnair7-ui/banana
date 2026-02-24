import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

export const metadata: Metadata = {
  title: "Returns Policy",
  description:
    "AMARA returns and refund policy — 14-day returns in accordance with EU consumer rights.",
};

export default function ReturnsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <Breadcrumbs items={[{ label: "Returns Policy" }]} />

      <h1 className="font-serif text-4xl md:text-5xl font-medium mb-8">
        Returns Policy
      </h1>

      <div className="space-y-8 text-muted-foreground leading-relaxed">
        <p className="text-sm">Last updated: February 2026</p>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            14-Day Right of Withdrawal
          </h2>
          <p>
            In accordance with the EU Consumer Rights Directive, you have the right
            to return any item within 14 days of receiving your order, without
            giving a reason. The 14-day period begins on the day you (or a person
            you nominate) receive the goods.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            How to Return
          </h2>
          <ol className="list-decimal pl-6 space-y-2">
            <li>
              Email us at hello@amara.se with your order number and the item(s) you
              wish to return.
            </li>
            <li>
              We will provide you with a prepaid return shipping label and
              instructions.
            </li>
            <li>
              Pack the item securely in its original packaging and attach the return
              label.
            </li>
            <li>
              Drop the parcel at the nearest postal point. We recommend keeping the
              tracking receipt.
            </li>
          </ol>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            Return Conditions
          </h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Items must be in their original, unused condition.</li>
            <li>Items must be returned in their original AMARA packaging.</li>
            <li>
              Limited edition items and bespoke commissions are eligible for return
              under the statutory 14-day right of withdrawal.
            </li>
            <li>
              Items that have been used, damaged, or altered after delivery cannot
              be returned for a refund.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            Refunds
          </h2>
          <p>
            Once we receive and inspect your returned item, we will process your
            refund within 5&ndash;7 business days. The refund will be issued to the
            original payment method used at checkout. You will receive an email
            confirmation when the refund has been processed.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            Damaged or Defective Items
          </h2>
          <p>
            If your item arrives damaged or defective, please contact us within 48
            hours of delivery with photographs of the damage. We will arrange a
            free return and send a replacement or issue a full refund, including
            shipping costs.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            Questions?
          </h2>
          <p>
            If you have any questions about our returns policy, please{" "}
            <Link
              href="/contact"
              className="underline hover:text-foreground transition-colors"
            >
              contact us
            </Link>
            . We are always happy to help.
          </p>
        </section>
      </div>
    </div>
  );
}
