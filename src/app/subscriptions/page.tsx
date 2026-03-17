import VideoCard from "@/components/VideoCard";
import { generateDummyVideos } from "@/lib/dummy-data";
import { PlaySquare } from "lucide-react";

export default function Subscriptions() {
  const subVideos = generateDummyVideos(16, "subs");

  return (
    <div className="pb-10">
      <div className="flex items-center gap-4 mb-8">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600/20 text-blue-500">
          <PlaySquare className="h-8 w-8" />
        </div>
        <h1 className="text-3xl font-bold">Subscriptions</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10">
        {subVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}
