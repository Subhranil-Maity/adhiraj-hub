import { CheckCircle2, MoreVertical } from "lucide-react";

const CREATOR_URL = "https://sandovallegacygroup.com/wp-content/uploads/2025/08/Screenshot-2025-08-14-at-9.19.56-AM-854x675.png";

export interface VideoInfo {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  uploader: string;
  views: string;
  uploadedAt: string;
  verified?: boolean;
}

export default function VideoCard({ video }: { video: VideoInfo }) {
  return (
    <div className="flex flex-col gap-3 group cursor-pointer">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-surface">
        {/* Placeholder Thumbnail */ }
        <img
          src={video.thumbnail}
          alt={video.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 blur-md group-hover:blur-sm"
        />
        <div className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs font-medium text-white">
          {video.duration}
        </div>
      </div>
      
      <div className="flex gap-3 items-start">
        <div className="h-9 w-9 shrink-0 rounded-full bg-surface overflow-hidden">
           <img
             src={CREATOR_URL}
             alt={`${video.uploader} avatar`}
             className="h-full w-full object-cover"
           />
        </div>
        <div className="flex flex-col flex-1">
          <h3 className="line-clamp-2 text-sm font-semibold leading-tight text-white group-hover:text-primary transition-colors">
            {video.title}
          </h3>
          <div className="mt-1 flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors">
            <span>{video.uploader}</span>
            {video.verified && <CheckCircle2 className="h-3.5 w-3.5 text-gray-400" />}
          </div>
          <div className="flex items-center text-sm text-gray-400">
            <span>{video.views} views</span>
            <span className="mx-1.5 text-[0.6rem]">•</span>
            <span>{video.uploadedAt}</span>
          </div>
        </div>
        <button className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-white transition-opacity">
           <MoreVertical className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
