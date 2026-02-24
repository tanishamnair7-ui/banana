import { Skeleton } from "@/components/ui/skeleton";

export default function ShopLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <Skeleton className="h-5 w-32 mb-6" />
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="w-full lg:w-64 shrink-0">
          <Skeleton className="h-96 w-full rounded-xl" />
        </div>
        <div className="flex-1">
          <div className="flex justify-between mb-8">
            <Skeleton className="h-10 w-48" />
            <Skeleton className="h-10 w-32" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i}>
                <Skeleton className="aspect-[3/4] w-full rounded-2xl mb-4" />
                <Skeleton className="h-3 w-20 mb-2" />
                <Skeleton className="h-5 w-40 mb-2" />
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
