"use client";

import { Home, Flame, PlusCircle, PlaySquare, Folders } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-14 items-center justify-around bg-surface border-t border-white/10 sm:hidden pb-safe">
      <NavItem href="/" icon={<Home className="h-5 w-5" />} label="Home" active={pathname === "/"} />
      <NavItem href="/trending" icon={<Flame className="h-5 w-5" />} label="Trending" active={pathname === "/trending"} />
      <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors">
        <PlusCircle className="h-7 w-7 text-white" />
      </button>
      <NavItem href="/subscriptions" icon={<PlaySquare className="h-5 w-5" />} label="Subs" active={pathname === "/subscriptions"} />
      <NavItem href="/history" icon={<Folders className="h-5 w-5" />} label="History" active={pathname === "/history"} />
    </nav>
  );
}

function NavItem({ href, icon, label, active = false }: { href: string; icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <Link href={href} className={`flex flex-col items-center justify-center gap-1 w-16 p-1 transition-colors ${active ? "text-primary" : "text-gray-400 hover:text-white"}`}>
      {icon}
      <span className="text-[10px] sm:text-xs font-medium">{label}</span>
    </Link>
  );
}
