import VideoCard from "@/components/VideoCard";
import { generateDummyVideos, CATEGORIES } from "@/lib/dummy-data";
import Link from "next/link";

const DUMMY_VIDEOS = generateDummyVideos(16, "home");

export default async function Home({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const resolvedParams = await searchParams;
  const currentCategory = resolvedParams.category || "All";
  
  // Basic filtering mock: If not "All", just show a subset of videos to simulate filtering
  const displayVideos = currentCategory === "All" 
    ? DUMMY_VIDEOS 
    : DUMMY_VIDEOS.filter((_, i) => i % 2 === 0).slice(0, 8); // Just a mock filter

  return (
    <div className="pb-10">
      <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-4 mb-4 sm:mb-6 scrollbar-hide px-4 sm:px-0 -mx-4 sm:mx-0">
        {CATEGORIES.map((tag, i) => {
          const isActive = currentCategory === tag;
          return (
            <Link
              key={i}
              href={`/?category=${encodeURIComponent(tag)}`}
              shallow
              className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                isActive
                  ? "bg-white text-black"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {tag}
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10">
        {displayVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}

