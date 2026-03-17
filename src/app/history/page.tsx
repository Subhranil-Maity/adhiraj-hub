import VideoCard from "@/components/VideoCard";
import { generateDummyVideos } from "@/lib/dummy-data";
import { Clock } from "lucide-react";

export default function History() {
  const historyVideos = generateDummyVideos(8, "history");

  return (
    <div className="pb-10 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-white">
          <Clock className="h-8 w-8" />
        </div>
        <h1 className="text-3xl font-bold">History</h1>
      </div>
      <div className="flex flex-col gap-6">
        <h3 className="font-semibold text-xl border-b border-white/10 pb-2">Today</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10">
          {historyVideos.slice(0, 4).map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
        
        <h3 className="font-semibold text-xl border-b border-white/10 pb-2 mt-6">Yesterday</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10">
          {historyVideos.slice(4, 8).map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </div>
  );
}
