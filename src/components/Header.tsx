import { Search, Bell, Upload, Menu, UserCircle, Mic } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex h-14 sm:h-16 items-center justify-between bg-surface px-4 shadow-md">
      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        <button className="hidden sm:block p-2 hover:bg-white/10 rounded-full transition-colors">
          <Menu className="h-6 w-6 text-white" />
        </button>
        <div className="flex items-center text-xl sm:text-2xl font-bold tracking-tight">
          <span className="text-white">Adhiraj</span>
          <span className="ml-1 rounded bg-primary px-1 sm:px-1.5 py-0.5 text-black">
            Hub
          </span>
        </div>
      </div>

      {/* Desktop Search */}
      <div className="hidden sm:flex flex-1 items-center justify-center px-8">
        <div className="flex w-full max-w-xl items-center rounded-full bg-white/10 px-4 py-2 focus-within:ring-1 focus-within:ring-primary">
          <input
            type="text"
            placeholder="Search Adhiraj Hub"
            className="w-full bg-transparent outline-none placeholder:text-gray-400"
          />
          <button className="ml-2 text-gray-400 hover:text-white">
            <Search className="h-5 w-5" />
          </button>
        </div>
        <button className="ml-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors">
            <Mic className="h-5 w-5 text-white" />
        </button>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        {/* Mobile Search Icon */}
        <button className="sm:hidden p-2 hover:bg-white/10 rounded-full transition-colors">
          <Search className="h-5 w-5 text-white" />
        </button>
        
        <button className="hidden sm:flex items-center gap-2 rounded bg-white/10 px-3 py-1.5 text-sm font-semibold hover:bg-white/20 transition-colors">
          <Upload className="h-4 w-4" />
          <span>Upload</span>
        </button>
        <button className="hidden sm:block p-2 hover:bg-white/10 rounded-full transition-colors">
          <Bell className="h-5 w-5 text-white" />
        </button>
        <button className="p-1 sm:p-2 hover:bg-white/10 rounded-full transition-colors">
          <UserCircle className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
        </button>
      </div>
    </header>
  );
}
