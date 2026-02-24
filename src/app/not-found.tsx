import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center">
      <h1 className="font-serif text-6xl font-medium mb-4">404</h1>
      <p className="text-xl text-muted-foreground mb-2">Page Not Found</p>
      <p className="text-muted-foreground mb-8">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="flex gap-4 justify-center">
        <Button variant="luxury" size="lg" asChild>
          <Link href="/">Return Home</Link>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <Link href="/shop">Browse Shop</Link>
        </Button>
      </div>
    </div>
  );
}
