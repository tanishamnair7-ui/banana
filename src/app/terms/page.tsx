import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "AMARA terms and conditions of sale.",
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />

      <h1 className="font-serif text-4xl md:text-5xl font-medium mb-8">
        Terms & Conditions
      </h1>

      <div className="space-y-8 text-muted-foreground leading-relaxed">
        <p className="text-sm">Last updated: February 2026</p>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            1. General
          </h2>
          <p>
            These Terms and Conditions govern your use of the AMARA website
            (amara.se) and any purchases made through it. By placing an order, you
            agree to these terms. AMARA AB is registered in Sweden (org. nr.
            559XXX-XXXX).
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            2. Products & Pricing
          </h2>
          <p>
            All prices are displayed in EUR and include VAT where applicable. We
            reserve the right to update prices at any time, though orders placed
            before a price change will be honoured at the original price. Product
            images are representative; handcrafted items may have slight natural
            variations that are a hallmark of authenticity, not defects.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            3. Orders
          </h2>
          <p>
            An order constitutes a binding offer to purchase. We confirm acceptance
            by sending an order confirmation email. We reserve the right to decline
            orders if stock is unavailable or if we suspect fraudulent activity.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            4. Payment
          </h2>
          <p>
            Payment is processed securely through Stripe. We accept Visa,
            Mastercard, and American Express. Payment is taken at the time of order.
            All transactions are in EUR.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            5. Shipping
          </h2>
          <p>
            We ship to all EU member states from Stockholm, Sweden. Delivery times
            are estimates and not guarantees. Complimentary shipping applies to
            orders over &euro;150. Risk of loss passes to the buyer upon delivery
            to the carrier.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            6. Returns & Right of Withdrawal
          </h2>
          <p>
            Under the EU Consumer Rights Directive, you have the right to withdraw
            from a purchase within 14 days of receiving the goods, without giving a
            reason. To exercise this right, contact us at hello@amara.se. Items
            must be returned in their original, unused condition with all
            packaging. Refunds will be issued to the original payment method within
            14 days of receiving the returned goods.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            7. Intellectual Property
          </h2>
          <p>
            All content on this website — including text, images, logos, and design
            — is the property of AMARA AB or its licensors and is protected by
            copyright and intellectual property laws. Reproduction without written
            consent is prohibited.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            8. Limitation of Liability
          </h2>
          <p>
            To the maximum extent permitted by law, AMARA AB shall not be liable
            for any indirect, incidental, or consequential damages arising from
            your use of this website or purchase of our products. This does not
            affect your statutory consumer rights under EU law.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            9. Governing Law
          </h2>
          <p>
            These terms are governed by the laws of Sweden. Any disputes shall be
            subject to the jurisdiction of the Swedish courts, without prejudice to
            any mandatory consumer protection rules of your country of residence.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            10. Contact
          </h2>
          <p>
            AMARA AB, Birger Jarlsgatan 12, 114 34 Stockholm, Sweden.
            <br />
            Email: hello@amara.se
          </p>
        </section>
      </div>
    </div>
  );
}
