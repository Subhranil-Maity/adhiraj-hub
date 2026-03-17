import VideoCard from "@/components/VideoCard";
import { generateDummyVideos } from "@/lib/dummy-data";
import { Flame } from "lucide-react";

export default function Trending() {
  const trendingVideos = generateDummyVideos(12, "trending");

  return (
    <div className="pb-10">
      <div className="flex items-center gap-4 mb-8">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-600/20 text-primary">
          <Flame className="h-8 w-8" />
        </div>
        <h1 className="text-3xl font-bold">Trending</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10">
        {trendingVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}
