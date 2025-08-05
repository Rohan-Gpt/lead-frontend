import { Suspense } from "react";
import { FilterDropdowns } from "@/components/filter-dropdown";
import { LeaderboardSkeleton } from "@/components/leaderboard-skeleton";
import { LeaderboardContent } from "@/components/leaderboard-content";

// This is now a Server Component (SSR)
export default async function PeerlistLeaderboard() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Peerlist Top Builders</h1>
        <p className="text-gray-600">
          The top <span className="font-semibold">100</span> out of <span className="font-semibold">3414</span> builders on Peerlist. This leaderboard champions Peerlist's most relentless, consistent, and inspiring builders.
        </p>
      </div>
      <FilterDropdowns />
      <Suspense fallback={<LeaderboardSkeleton />}>
        <LeaderboardContent />
      </Suspense>
    </>
  );
}
