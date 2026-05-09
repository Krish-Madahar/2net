export function MovieCardSkeleton() {
  return <div className="flex-shrink-0 w-[220px] h-[330px] rounded-md skeleton" />;
}

export function MovieRowSkeleton() {
  return (
    <div className="mb-6 md:mb-8 px-4 md:px-14">
      <div className="w-48 h-7 skeleton rounded mb-3" />
      <div className="flex gap-1.5 overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <MovieCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

export function HeroBannerSkeleton() {
  return <div className="h-[56vw] max-h-[85vh] min-h-[500px] skeleton mb-2" />;
}

export function BrowsePageSkeleton() {
  return (
    <div>
      <HeroBannerSkeleton />
      <MovieRowSkeleton />
      <MovieRowSkeleton />
      <MovieRowSkeleton />
      <MovieRowSkeleton />
    </div>
  );
}