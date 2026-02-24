"use client";

import { useState } from "react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContactForm } from "@/lib/actions/contact";
import { Mail, MapPin } from "lucide-react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const result = await submitContactForm(formData);

    if (result.error) {
      setStatus("error");
      setMessage(result.error);
    } else {
      setStatus("success");
      setMessage("Thank you for your message. We will be in touch shortly.");
      (e.target as HTMLFormElement).reset();
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <Breadcrumbs items={[{ label: "Contact" }]} />

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Contact info */}
        <div>
          <h1 className="font-serif text-4xl md:text-5xl font-medium mb-4">
            Get in Touch
          </h1>
          <p className="text-muted-foreground leading-relaxed mb-10">
            Whether you have a question about a piece, need styling advice, or
            want to discuss a bespoke commission — we would love to hear from you.
          </p>

          <div className="space-y-6">
            <div className="flex gap-4">
              <Mail className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm">Email</p>
                <p className="text-sm text-muted-foreground">hello@amara.se</p>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm">Address</p>
                <p className="text-sm text-muted-foreground">
                  AMARA AB
                  <br />
                  Birger Jarlsgatan 12
                  <br />
                  114 34 Stockholm, Sweden
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact form */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" required placeholder="Your name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                name="subject"
                required
                placeholder="How can we help?"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                required
                rows={6}
                placeholder="Tell us more..."
              />
            </div>
            <Button
              type="submit"
              variant="luxury"
              size="lg"
              disabled={status === "loading"}
              className="w-full sm:w-auto"
            >
              {status === "loading" ? "Sending..." : "Send Message"}
            </Button>

            {message && (
              <p
                className={`text-sm ${
                  status === "error" ? "text-destructive" : "text-muted-foreground"
                }`}
              >
                {message}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
