"use client";

import { Home, Flame, ThumbsUp, Layers, PlaySquare, Clock, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-16 hidden h-[calc(100vh-4rem)] w-64 flex-col overflow-y-auto bg-surface p-4 xl:flex border-r border-white/10">
      <nav className="flex flex-col gap-2">
        <SidebarItem href="/" icon={<Home />} label="Home" active={pathname === "/"} />
        <SidebarItem href="/trending" icon={<Flame />} label="Trending" active={pathname === "/trending"} />
        <SidebarItem href="/subscriptions" icon={<PlaySquare />} label="Subscriptions" active={pathname === "/subscriptions"} />
        <div className="my-2 border-t border-white/10" />
        <SidebarItem href="/categories" icon={<Layers />} label="Categories" active={pathname === "/categories"} />
        <SidebarItem href="#" icon={<Users />} label="Community" active={pathname === "/community"} />
        <div className="my-2 border-t border-white/10" />
        <SidebarItem href="/history" icon={<Clock />} label="History" active={pathname === "/history"} />
        <SidebarItem href="#" icon={<ThumbsUp />} label="Liked Videos" active={pathname === "/liked"} />
      </nav>
    </aside>
  );
}

function SidebarItem({ href, icon, label, active = false }: { href: string; icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <Link
      href={href}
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
    </Link>
  );
}
