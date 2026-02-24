"use client";

import { useState } from "react";
import { subscribeNewsletter } from "@/lib/actions/newsletter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm({ className }: { className?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const result = await subscribeNewsletter(formData);

    if (result.error) {
      setStatus("error");
      setMessage(result.error);
    } else {
      setStatus("success");
      setMessage("Welcome to AMARA. We'll be in touch.");
      (e.target as HTMLFormElement).reset();
    }
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="flex gap-3">
        <Input
          type="email"
          name="email"
          placeholder="Enter your email"
          required
          disabled={status === "loading"}
          className="flex-1"
          aria-label="Email address for newsletter"
        />
        <Button
          type="submit"
          variant="luxury"
          disabled={status === "loading"}
        >
          {status === "loading" ? "..." : "Subscribe"}
        </Button>
      </div>
      {message && (
        <p
          className={`mt-2 text-sm ${
            status === "error" ? "text-destructive" : "text-muted-foreground"
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
