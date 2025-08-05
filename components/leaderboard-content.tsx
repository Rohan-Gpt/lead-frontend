import { getBuilders } from "@/lib/data";
import Image from "next/image";

type builder = {
  user: {
    id: string;
    firstName: string;
    lastName: string;
    displayName: string;
    profilePicture: string;
    headline: string;
    profileHandle: string;
    verified: boolean;
    canSuperUpvote: boolean;
    upvoteWeight: number;
  };
  rank: number;
  rankShift: number;
  launchCount: number;
  totalPoints: number;
  projects: [
    {
      id: string;
      title: string;
      tagline: string;
      featuredOn: string;
      logo: string;
      projectURL: string;
      images: string[];
    }
  ];
};

export async function LeaderboardContent() {
  const builders: builder[] = await getBuilders();

  if (!builders || builders.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 w-full p-6 text-center text-gray-600">
        No leaderboard data available.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 w-full overflow-hidden">
      <div className="hidden sm:grid grid-cols-12 gap-4 px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 text-xs sm:text-sm font-medium text-gray-500 uppercase tracking-wide">
        <div className="col-span-6">Builders</div>
        <div className="col-span-3">Launches</div>
        <div className="col-span-3 text-right">Points</div>
      </div>

      {builders.map((builder) => (
        <div
          key={builder.user.id}
          className="grid grid-cols-12 gap-3 sm:gap-4 px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-100 hover:bg-gray-50"
        >
          <div className="col-span-12 sm:col-span-6 flex items-center gap-3 sm:gap-4 order-1">
            <div className="flex items-center gap-2 sm:gap-3">
              {builder.rank <= 3 ? (
                <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-xs font-bold">🏆</span>
                </div>
              ) : (
                <span className="text-gray-400 font-medium w-6 text-center shrink-0">
                  #{builder.rank}
                </span>
              )}
              <div className="relative">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100">
                  <Image
                    src={
                      (builder.user.profilePicture?.startsWith("http")
                        ? builder.user.profilePicture
                        : "/file.svg") || "/file.svg"
                    }
                    alt={builder.user.displayName}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                    unoptimized
                  />
                </div>
                {builder.user.verified && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                )}
              </div>
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-900 truncate">
                {builder.user.displayName}
              </h3>
              <p className="text-sm text-gray-600 truncate">
                {builder.user.headline}
              </p>
            </div>
          </div>
          <div className="hidden sm:col-span-3 sm:block order-3 sm:order-2">
            <div className="flex items-center sm:justify-start justify-start">
              <div className="flex items-center space-x-1">
                {builder.projects.slice(0, 3).map((project, index) => (
                  <div
                    key={index}
                    className="w-8 h-8 rounded-lg overflow-hidden border border-gray-200 bg-gray-50 flex items-center justify-center"
                  >
                    <Image
                      src={
                        (project.logo?.startsWith("http")
                          ? project.logo
                          : project.images?.[0]) || "/file.svg"
                      }
                      alt={project.title}
                      width={32}
                      height={32}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                  </div>
                ))}
                {builder.launchCount > builder.projects.slice(0, 3).length && (
                  <div className="w-8 h-8 rounded-lg overflow-hidden border border-gray-200 bg-gray-50 flex items-center justify-center text-[10px] font-medium text-gray-700">
                    +
                    {builder.launchCount - Math.min(3, builder.projects.length)}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="col-span-4 sm:col-span-3 flex items-center justify-end sm:justify-end order-2 sm:order-3">
            <span className="font-semibold text-gray-900 text-sm sm:text-base">
              {builder.totalPoints}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
