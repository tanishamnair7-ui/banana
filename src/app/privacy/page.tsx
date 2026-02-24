import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "AMARA privacy policy — how we collect, use, and protect your personal data.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />

      <h1 className="font-serif text-4xl md:text-5xl font-medium mb-8">Privacy Policy</h1>

      <div className="prose prose-neutral max-w-none space-y-8 text-muted-foreground leading-relaxed">
        <p className="text-sm">Last updated: February 2026</p>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            1. Who We Are
          </h2>
          <p>
            AMARA AB (&quot;AMARA&quot;, &quot;we&quot;, &quot;us&quot;) is a company
            registered in Sweden (org. nr. 559XXX-XXXX) with its registered office at
            Birger Jarlsgatan 12, 114 34 Stockholm, Sweden. We are the data controller
            for the personal data processed through this website.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            2. Data We Collect
          </h2>
          <p>We collect the following categories of personal data:</p>
          <ul className="list-disc pl-6 space-y-1 mt-2">
            <li>
              <strong className="text-foreground">Order data:</strong> Name, email, shipping address,
              and payment information (processed by Stripe; we do not store card details).
            </li>
            <li>
              <strong className="text-foreground">Newsletter data:</strong> Email address when you
              subscribe to our newsletter.
            </li>
            <li>
              <strong className="text-foreground">Contact data:</strong> Name, email, and message
              content when you use our contact form.
            </li>
            <li>
              <strong className="text-foreground">Usage data:</strong> Anonymised analytics data
              about how you browse our website.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            3. Legal Basis for Processing
          </h2>
          <p>Under the GDPR, we process your data on the following bases:</p>
          <ul className="list-disc pl-6 space-y-1 mt-2">
            <li>
              <strong className="text-foreground">Contract:</strong> To fulfil orders and deliver
              products to you.
            </li>
            <li>
              <strong className="text-foreground">Consent:</strong> For newsletter subscriptions and
              marketing communications.
            </li>
            <li>
              <strong className="text-foreground">Legitimate interest:</strong> To improve our
              website, prevent fraud, and respond to enquiries.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            4. How We Use Your Data
          </h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Processing and fulfilling your orders</li>
            <li>Sending order confirmations and shipping updates</li>
            <li>Sending newsletters (only with your consent)</li>
            <li>Responding to your enquiries</li>
            <li>Improving our website and services</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            5. Data Sharing
          </h2>
          <p>
            We share your data only with trusted third-party service providers who are
            necessary for our operations:
          </p>
          <ul className="list-disc pl-6 space-y-1 mt-2">
            <li>
              <strong className="text-foreground">Stripe</strong> — Payment processing
            </li>
            <li>
              <strong className="text-foreground">Supabase</strong> — Database hosting (EU data
              residency)
            </li>
            <li>
              <strong className="text-foreground">Postal carriers</strong> — Order delivery
            </li>
          </ul>
          <p className="mt-2">We do not sell your personal data to third parties.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            6. Your Rights
          </h2>
          <p>Under the GDPR, you have the right to:</p>
          <ul className="list-disc pl-6 space-y-1 mt-2">
            <li>Access your personal data</li>
            <li>Rectify inaccurate data</li>
            <li>Erase your data (&quot;right to be forgotten&quot;)</li>
            <li>Restrict or object to processing</li>
            <li>Data portability</li>
            <li>Withdraw consent at any time</li>
          </ul>
          <p className="mt-2">
            To exercise any of these rights, contact us at privacy@amara.se.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            7. Data Retention
          </h2>
          <p>
            We retain order data for the legally required period (7 years for accounting
            purposes under Swedish law). Newsletter data is retained until you unsubscribe.
            Contact form data is retained for 12 months.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-medium text-foreground mb-3">
            8. Contact
          </h2>
          <p>
            For any privacy-related questions, contact our data protection officer at
            privacy@amara.se or write to AMARA AB, Birger Jarlsgatan 12, 114 34 Stockholm,
            Sweden.
          </p>
        </section>
      </div>
    </div>
  );
}
