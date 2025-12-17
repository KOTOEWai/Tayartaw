export default function Loading() {
  return (
    <main className="p-4 sm:p-8 max-w-5xl mx-auto animate-pulse ">
      {/* Video Player Skeleton */}
      <div className="relative w-full pb-[56.25%] bg-slate-200  rounded-lg overflow-hidden  mb-6" />

      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column Skeleton */}
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4 pb-6 border-b border-border">
            <div className="h-8 bg-muted rounded w-3/4" />
            <div className="h-4 bg-muted rounded w-1/2" />
            <div className="h-3 bg-muted rounded w-1/3" />
          </div>

          <div className="flex justify-between">
            <div className="flex flex-wrap gap-3">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="h-10 w-24 bg-muted rounded-lg"
                />
              ))}
            </div>
            <div className="h-10 w-20 bg-muted rounded-lg" />
          </div>

          <div className="space-y-3">
            <div className="h-5 bg-muted rounded w-1/3" />
            <div className="h-3 bg-muted rounded w-full" />
            <div className="h-3 bg-muted rounded w-5/6" />
            <div className="h-3 bg-muted rounded w-2/3" />
          </div>
        </div>

        {/* Sidebar Skeleton */}
        <aside className="space-y-6">
          <div className="h-5 bg-muted rounded w-1/2" />

          {/* Related Videos */}
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="space-y-2 pb-4 border-b border-border last:border-0"
              >
                <div className="aspect-video bg-muted rounded-lg" />
                <div className="h-4 bg-muted rounded w-5/6" />
                <div className="h-3 bg-muted rounded w-1/3" />
              </div>
            ))}
          </div>

          <div className="h-12 bg-muted rounded-lg" />
        </aside>
      </div>
    </main>
  );
}
