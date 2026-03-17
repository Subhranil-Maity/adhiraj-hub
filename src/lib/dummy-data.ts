import { VideoInfo } from "@/components/VideoCard";

export const CREATOR_URL = "https://sandovallegacygroup.com/wp-content/uploads/2025/08/Screenshot-2025-08-14-at-9.19.56-AM-854x675.png";

export function generateDummyVideos(count: number, prefix: string = "video"): VideoInfo[] {
  return Array.from({ length: count }).map((_, i) => ({
    id: `${prefix}-${i}`,
    title: `Premium Content Vol. ${i + 1} | Adhiraj Hub Exclusive 4K HD `,
    thumbnail: `https://picsum.photos/seed/${prefix}-${i + 42}/640/360`,
    duration: `${Math.floor(Math.random() * 20) + 5}:${Math.floor(Math.random() * 60).toString().padStart(2, "0")}`,
    uploader: `Creator ${i % 5 + 1}`,
    views: `${Math.floor(Math.random() * 900 + 10)}K`,
    uploadedAt: `${Math.floor(Math.random() * 11 + 1)} months ago`,
    verified: Math.random() > 0.5,
  }));
}

export const CATEGORIES = [
  "All", "Trending", "Newest", "Premium", "Verified Creators", "VR 360", "4K HDR", "Amateur", "Cinematic", "Exclusive"
];
