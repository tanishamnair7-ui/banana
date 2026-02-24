import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about AMARA — shipping, returns, materials, authenticity, and more.",
};

const faqs = [
  {
    category: "Shipping & Delivery",
    questions: [
      {
        q: "Where do you ship to?",
        a: "We deliver to all 27 EU member states. All shipments originate from Stockholm, Sweden. As we are an EU-registered business, there are no customs fees or surprise charges for EU customers.",
      },
      {
        q: "How long does delivery take?",
        a: "Standard EU delivery takes 5–10 business days. Fragile items or large pieces may require special handling and may take 7–14 business days. You will receive tracking information via email once your order ships.",
      },
      {
        q: "Is shipping free?",
        a: "Complimentary shipping on all orders over €150. For orders below this threshold, a flat shipping fee of €12 applies across the EU.",
      },
      {
        q: "How are items packaged?",
        a: "Every piece is wrapped in acid-free tissue, nestled in custom protective packaging, and placed in a branded AMARA box. Fragile items receive additional cushioning. We use recyclable and sustainable packaging materials wherever possible.",
      },
    ],
  },
  {
    category: "Returns & Exchanges",
    questions: [
      {
        q: "What is your return policy?",
        a: "In accordance with EU consumer rights, you have 14 days from delivery to return any item for a full refund. Items must be returned in their original condition and packaging. Please see our full returns policy for details.",
      },
      {
        q: "How do I initiate a return?",
        a: "Contact us at hello@amara.se with your order number. We will provide a prepaid return label and instructions. Refunds are processed within 5–7 business days of receiving the returned item.",
      },
      {
        q: "Can I exchange an item?",
        a: "We are happy to accommodate exchanges subject to availability. Contact us and we will arrange the swap. If the replacement item differs in price, we will adjust the charge accordingly.",
      },
    ],
  },
  {
    category: "Materials & Craft",
    questions: [
      {
        q: "How do I care for my AMARA piece?",
        a: "Each product comes with specific care instructions. Generally: keep metal objects dry and dust with a soft cloth, store textiles in breathable fabric bags, and keep fragrances away from direct sunlight. Detailed care cards accompany every shipment.",
      },
      {
        q: "Are the materials sustainably sourced?",
        a: "Yes. Handcraft is inherently sustainable — our artisans use natural materials (brass, bronze, silk, cotton, sandalwood) with minimal environmental impact. We prioritise makers who use traditional, low-energy techniques and locally sourced materials.",
      },
      {
        q: "What makes these objects 'limited edition'?",
        a: "Certain pieces are produced in strictly limited quantities due to material scarcity, technique complexity, or the maker's capacity. Each limited edition item is individually numbered and comes with an enhanced certificate of authenticity.",
      },
    ],
  },
  {
    category: "Authenticity & Provenance",
    questions: [
      {
        q: "How can I verify authenticity?",
        a: "Every AMARA purchase includes a certificate of authenticity with the maker's name, region, technique, and a unique product identifier. Limited edition pieces include individual numbering (e.g., '7 of 25').",
      },
      {
        q: "Do you work directly with artisans?",
        a: "Yes. We maintain direct relationships with artisan families and cooperatives across India. There are no intermediaries. This ensures fair compensation for makers and complete traceability for you.",
      },
    ],
  },
  {
    category: "Orders & Payment",
    questions: [
      {
        q: "What payment methods do you accept?",
        a: "We accept all major credit and debit cards (Visa, Mastercard, American Express) through our secure Stripe-powered checkout. All transactions are processed in EUR.",
      },
      {
        q: "Can I modify or cancel my order?",
        a: "Orders can be modified or cancelled within 2 hours of placement. After that, the order enters our fulfilment process. Contact us at hello@amara.se as soon as possible.",
      },
      {
        q: "Is my payment information secure?",
        a: "Absolutely. All payments are processed by Stripe, a PCI Level 1 certified payment processor. We never store your card details on our servers. Checkout is protected by SSL encryption and 3D Secure authentication.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <Breadcrumbs items={[{ label: "FAQ" }]} />

      <h1 className="font-serif text-4xl md:text-5xl font-medium mb-4">
        Frequently Asked Questions
      </h1>
      <p className="text-muted-foreground leading-relaxed mb-12">
        Everything you need to know about shopping with AMARA. Can&apos;t find
        your answer?{" "}
        <Link href="/contact" className="underline hover:text-foreground transition-colors">
          Get in touch
        </Link>
        .
      </p>

      <div className="space-y-10">
        {faqs.map((section) => (
          <div key={section.category}>
            <h2 className="font-serif text-xl font-medium mb-4">
              {section.category}
            </h2>
            <Accordion>
              {section.questions.map((item) => (
                <AccordionItem key={item.q} value={item.q}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>
                    <p className="leading-relaxed">{item.a}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>
    </div>
  );
}
