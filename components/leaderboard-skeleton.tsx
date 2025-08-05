import { Skeleton } from "@/components/ui/skeleton";

export function LeaderboardSkeleton() {
  return (
    <div className="bg-white rounded-lg border border-gray-200">
      {/* Header */}
      <div className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-gray-200 text-sm font-medium text-gray-500 uppercase tracking-wide">
        <div className="col-span-6">Builders</div>
        <div className="col-span-3">Launches</div>
        <div className="col-span-3 text-right">Points</div>
      </div>

      {/* Skeleton rows */}
      {Array.from({ length: 10 }).map((_, index) => (
        <div
          key={index}
          className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-gray-100"
        >
          <div className="col-span-6 flex items-center gap-4">
            <div className="flex items-center gap-3">
              {/* Rank skeleton */}
              <Skeleton className="h-6 w-6 rounded-full" />

              {/* Avatar skeleton */}
              <Skeleton className="h-10 w-10 rounded-full" />
            </div>

            {/* Builder info skeleton */}
            <div className="flex-1">
              <Skeleton className="h-4 w-32 mb-2" />
              <Skeleton className="h-3 w-48" />
            </div>
          </div>

          {/* Launches skeleton */}
          <div className="col-span-3 flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Skeleton className="h-8 w-8 rounded-lg" />
              <Skeleton className="h-8 w-8 rounded-lg" />
              <Skeleton className="h-8 w-8 rounded-lg" />
              <Skeleton className="h-3 w-6 ml-1" />
            </div>
          </div>

          {/* Points skeleton */}
          <div className="col-span-3 flex items-center justify-end">
            <Skeleton className="h-4 w-12" />
          </div>
        </div>
      ))}
    </div>
  );
}
