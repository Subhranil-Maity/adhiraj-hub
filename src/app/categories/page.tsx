import { CATEGORIES } from "@/lib/dummy-data";
import { Layers } from "lucide-react";
import Link from "next/link";

export default function Categories() {
  return (
    <div className="pb-10">
      <div className="flex items-center gap-4 mb-8">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-600/20 text-purple-500">
          <Layers className="h-8 w-8" />
        </div>
        <h1 className="text-3xl font-bold">Categories</h1>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {CATEGORIES.filter(c => c !== "All").map((category, i) => (
          <Link 
            href={`/?category=${encodeURIComponent(category)}`}
            key={i}
            className="group relative h-32 rounded-xl overflow-hidden bg-surface hover:ring-2 hover:ring-primary transition-all flex items-center justify-center"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-black/80 to-transparent group-hover:opacity-75 transition-opacity z-10" />
             <img 
               src={`https://picsum.photos/seed/cat-${i}/400/300`} 
               alt={category}
               className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 blur-sm"
             />
             <span className="relative z-20 font-bold text-lg md:text-xl text-white group-hover:text-primary transition-colors text-center px-2">
               {category}
             </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
