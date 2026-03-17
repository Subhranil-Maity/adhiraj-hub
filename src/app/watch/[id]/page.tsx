import VideoCard from "@/components/VideoCard";
import { generateDummyVideos, CREATOR_URL } from "@/lib/dummy-data";
import { CheckCircle2, ThumbsUp, ThumbsDown, Share2, Download, MoreHorizontal } from "lucide-react";

export default async function WatchPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const recommendedVideos = generateDummyVideos(10, "rec");

  return (
    <div className="flex flex-col lg:flex-row gap-6 pb-10 max-w-[1800px] mx-auto">
      {/* Main Player Section */}
      <div className="flex-1 min-w-0">
        <div className="w-full aspect-video bg-black rounded-xl overflow-hidden shadow-lg border border-white/5">
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
            title="Adhiraj Hub Player" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerPolicy="strict-origin-when-cross-origin" 
            allowFullScreen
          ></iframe>
        </div>
        
        <h1 className="text-xl sm:text-2xl font-bold mt-4 line-clamp-2">
          Adhiraj Hub Exclusive Premium Content Vol. {resolvedParams.id.split('-')[1] || '1'} (4K HDR)
        </h1>
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-3 pb-4 border-b border-white/10">
          <div className="flex items-center gap-4">
            <img src={CREATOR_URL} alt="Creator Avatar" className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover shrink-0" />
            <div className="flex flex-col">
               <div className="flex items-center gap-1">
                 <span className="font-bold text-base sm:text-lg">Adhiraj</span>
                 <CheckCircle2 className="h-4 w-4 text-gray-400" />
               </div>
               <span className="text-xs sm:text-sm text-gray-400">1.2M subscribers</span>
            </div>
            <button className="ml-2 sm:ml-4 bg-white text-black font-semibold px-4 py-2 rounded-full text-sm hover:bg-gray-200 transition-colors">
              Subscribe
            </button>
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
            <div className="flex items-center bg-white/10 rounded-full h-10">
              <button className="flex items-center gap-2 px-4 h-full hover:bg-white/20 rounded-l-full transition-colors border-r border-white/20">
                <ThumbsUp className="h-5 w-5" />
                <span className="text-sm font-medium">124K</span>
              </button>
              <button className="flex items-center px-4 h-full hover:bg-white/20 rounded-r-full transition-colors">
                <ThumbsDown className="h-5 w-5" />
              </button>
            </div>
            
            <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors h-10 px-4 rounded-full">
              <Share2 className="h-5 w-5" />
              <span className="text-sm font-medium hidden sm:block">Share</span>
            </button>
            
            <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors h-10 px-4 rounded-full">
              <Download className="h-5 w-5" />
              <span className="text-sm font-medium hidden sm:block">Download</span>
            </button>

            <button className="flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors h-10 w-10 shrink-0 rounded-full">
               <MoreHorizontal className="h-5 w-5" />
            </button>
          </div>
        </div>
        
        <div className="mt-4 bg-white/10 p-4 rounded-xl text-sm">
           <span className="font-bold mr-2">1.5M views</span>
           <span className="font-bold mr-2">2 days ago</span>
           <span className="text-primary font-semibold">#Premium</span> 
           <span className="text-primary font-semibold ml-1">#4K</span>
           <p className="mt-2 text-gray-200">
             Welcome to the premium Adhiraj Hub experience. Make sure to like, comment, and subscribe for more exclusive content from our verified creators!
           </p>
        </div>
      </div>

      {/* Recommended Sidebar */}
      <div className="w-full lg:w-[400px] xl:w-[450px] shrink-0 flex flex-col gap-4">
         <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {["All", "Related", "From Adhiraj", "Recently uploaded"].map((tag, i) => (
              <button key={i} className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${i === 0 ? "bg-white text-black" : "bg-white/10 text-white hover:bg-white/20"}`}>
                {tag}
              </button>
            ))}
         </div>
         <div className="flex flex-col gap-3">
           {recommendedVideos.map(video => (
             <VideoCard key={video.id} video={video} />
           ))}
         </div>
      </div>
    </div>
  );
}
