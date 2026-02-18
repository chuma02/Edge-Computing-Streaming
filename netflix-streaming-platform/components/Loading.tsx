// Loading skeleton for video cards
export function VideoCardSkeleton() {
  return (
    <div className="min-w-[150px] md:min-w-[250px] lg:min-w-[300px] animate-pulse">
      <div className="aspect-video bg-gray-800/50 rounded-md" />
    </div>
  );
}

// Loading skeleton for video row
export function VideoRowSkeleton() {
  return (
    <div className="space-y-3 px-4 md:px-16">
      <div className="h-6 w-48 bg-gray-800/50 rounded animate-pulse" />
      <div className="flex gap-2 md:gap-3 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <VideoCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

// Loading skeleton for hero section
export function HeroSkeleton() {
  return (
    <div className="relative h-[85vh] md:h-[95vh] w-full bg-gray-900 animate-pulse">
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
      <div className="relative h-full flex items-end md:items-center px-4 md:px-16 pb-32 md:pb-48">
        <div className="max-w-2xl space-y-5">
          <div className="h-20 w-3/4 bg-gray-800/50 rounded" />
          <div className="h-4 w-1/2 bg-gray-800/50 rounded" />
          <div className="h-24 w-full bg-gray-800/50 rounded" />
          <div className="flex gap-4">
            <div className="h-14 w-36 bg-gray-800/50 rounded" />
            <div className="h-14 w-36 bg-gray-800/50 rounded" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent" />
    </div>
  );
}

// Loading spinner
export function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center p-8">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
    </div>
  );
}

// Full page loading
export function PageLoading() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="text-red-600 text-6xl font-black animate-pulse tracking-tighter">NETFLIX</div>
        <LoadingSpinner />
      </div>
    </div>
  );
}
