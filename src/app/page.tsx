import VideoCard, { VideoInfo } from "@/components/VideoCard";

const DUMMY_VIDEOS: VideoInfo[] = Array.from({ length: 16 }).map((_, i) => ({
  id: `video-${i}`,
  title: `Premium Content Vol. ${i + 1} | Adhiraj Hub Exclusive 4K HD `,
  thumbnail: `https://picsum.photos/seed/${i + 42}/640/360`,
  duration: `${Math.floor(Math.random() * 20) + 5}:${Math.floor(Math.random() * 60).toString().padStart(2, "0")}`,
  uploader: `Creator ${i % 5 + 1}`,
  views: `${Math.floor(Math.random() * 900 + 10)}K`,
  uploadedAt: `${Math.floor(Math.random() * 11 + 1)} months ago`,
  verified: Math.random() > 0.5,
}));

export default function Home() {
  return (
    <div className="pb-10">
      <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-4 mb-4 sm:mb-6 scrollbar-hide px-4 sm:px-0 -mx-4 sm:mx-0">
        {["All", "Trending", "Newest", "Premium", "Verified Creators", "VR 360", "4K HDR"].map((tag, i) => (
          <button
            key={i}
            className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              i === 0
                ? "bg-white text-black"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10">
        {DUMMY_VIDEOS.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}

