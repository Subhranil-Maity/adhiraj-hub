import { Home, Flame, ThumbsUp, Layers, PlaySquare, Clock, Users } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-16 hidden h-[calc(100vh-4rem)] w-64 flex-col overflow-y-auto bg-surface p-4 xl:flex border-r border-white/10">
      <nav className="flex flex-col gap-2">
        <SidebarItem icon={<Home />} label="Home" active />
        <SidebarItem icon={<Flame />} label="Trending" />
        <SidebarItem icon={<PlaySquare />} label="Subscriptions" />
        <div className="my-2 border-t border-white/10" />
        <SidebarItem icon={<Layers />} label="Categories" />
        <SidebarItem icon={<Users />} label="Community" />
        <div className="my-2 border-t border-white/10" />
        <SidebarItem icon={<Clock />} label="History" />
        <SidebarItem icon={<ThumbsUp />} label="Liked Videos" />
      </nav>
    </aside>
  );
}

function SidebarItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button
      className={`flex items-center gap-4 rounded-lg px-3 py-2.5 transition-colors ${
        active
          ? "bg-primary text-black font-semibold"
          : "text-gray-300 hover:bg-white/10 hover:text-white"
      }`}
    >
      <div className={`[&>svg]:h-5 [&>svg]:w-5 ${active ? "text-black" : "text-gray-400"}`}>
        {icon}
      </div>
      <span>{label}</span>
    </button>
  );
}
