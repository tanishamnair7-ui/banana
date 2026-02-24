"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center">
      <h1 className="font-serif text-4xl font-medium mb-4">Something went wrong</h1>
      <p className="text-muted-foreground mb-8">
        We apologise for the inconvenience. Please try again.
      </p>
      <Button variant="luxury" size="lg" onClick={() => reset()}>
        Try Again
      </Button>
    </div>
  );
}
